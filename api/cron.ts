import { supabase } from '../src/lib/supabaseClient';
import { Resend } from 'resend';
import { GoogleGenerativeAI } from '@google/generative-ai';

const resend = new Resend(process.env.RESEND_API_KEY);
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export default async function handler(req: any, res: any) {
  try {
    if (!supabase) throw new Error("Supabase client is not initialized. Missing environment variables.");

    // 0. Auto-delete patient data older than 1 year for privacy/storage
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    
    await supabase
      .from('patients')
      .delete()
      .lt('createdAt', oneYearAgo.toISOString());

    // 1. Fetch remaining patients
    const { data: patients, error } = await supabase.from('patients').select('*');
    
    if (error) throw error;
    if (!patients || patients.length === 0) return res.status(200).json({ message: 'No patients found' });

    const today = new Date();
    today.setHours(0,0,0,0);

    const emailsToSend = [];

    for (const patient of patients) {
      let eventType = null;
      let promptContext = '';

      // Check dates
      if (patient.appointmentDate) {
        const apptDate = new Date(patient.appointmentDate);
        apptDate.setHours(0,0,0,0);
        const diffTime = apptDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          eventType = 'Reminder';
          promptContext = 'Upcoming appointment tomorrow';
        } else if (diffDays === -1 && patient.status !== 'Resolved') {
          eventType = 'Missed';
          promptContext = 'Missed their appointment yesterday';
        }
      }

      if (!eventType && patient.treatmentDate) {
        const treatDate = new Date(patient.treatmentDate);
        treatDate.setHours(0,0,0,0);
        const diffTime = today.getTime() - treatDate.getTime();
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 3) {
          eventType = 'FollowUp';
          promptContext = 'Treatment was 3 days ago, ask if health is okay';
        }
      }

      if (!eventType && patient.dob) {
        const dob = new Date(patient.dob);
        if (dob.getMonth() === today.getMonth() && dob.getDate() === today.getDate()) {
          eventType = 'Birthday';
          promptContext = 'Today is their birthday';
        }
      }

      // If an event is triggered and we haven't already contacted them for this specific event type recently
      if (eventType && patient.lastContactedType !== eventType) {
        // Generate Zomato-style message using Gemini in Hinglish
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `You are an automated assistant for a medical clinic. Write a short, highly personalized, and witty email (similar to Zomato's marketing push notifications) for a patient named ${patient.fullName}.
        Context: ${promptContext}. 
        Patient's Medical Condition (be very sensitive/light-hearted if mentioning): ${patient.condition}.
        CRITICAL INSTRUCTION: Write the message entirely in Hinglish (a fun, casual mix of Hindi and English written in the English alphabet, e.g., "Arre ${patient.fullName.split(' ')[0]}, aapki health ka dhyan rakhna hamari priority hai!").
        Make it warm, engaging, and action-oriented. Keep it under 3-4 sentences. Do not include subject lines or placeholders, just the raw body text.`;

        const result = await model.generateContent(prompt);
        const messageBody = result.response.text();

        // Send Email using Resend
        await resend.emails.send({
          from: 'Clinic Support <onboarding@resend.dev>', // Free tier Resend uses onboarding domain
          to: patient.email,
          subject: `A quick note regarding your health, ${patient.fullName.split(' ')[0]}!`,
          html: `<div style="font-family: sans-serif; color: #111611;">
                  <p>${messageBody.replace(/\n/g, '<br/>')}</p>
                  <hr style="border: 1px solid #eee; margin-top: 20px;" />
                  <p style="font-size: 12px; color: #888;">This is an automated message from your clinic.</p>
                 </div>`
        });

        // Mark as contacted in Supabase
        await supabase
          .from('patients')
          .update({ lastContactedType: eventType })
          .eq('id', patient.id);

        emailsToSend.push({ patient: patient.fullName, type: eventType });
      }
    }

    res.status(200).json({ success: true, processed: emailsToSend });
  } catch (err: any) {
    console.error('Cron Error:', err);
    res.status(500).json({ error: err.message });
  }
}
