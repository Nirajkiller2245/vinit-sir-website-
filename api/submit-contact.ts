import { Resend } from 'resend';

// Initialize Resend with the provided API key
const resend = new Resend(process.env.RESEND_API_KEY || 're_92XTQY9B_2e57hkYSp2DFVYQTK6AknEey');

export default async function handler(req: any, res: any) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { firstName, lastName, email, service, message, meetingDetails } = req.body;
    const adminEmail = 'ag9393175@gmail.com'; // Using the known admin email
    
    // Construct the email content
    let htmlContent = `
      <h2>New Contact Request</h2>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Service:</strong> ${service}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `;

    if (meetingDetails) {
      htmlContent += `
        <h3>Meeting Request Details</h3>
        <p><strong>Start:</strong> ${new Date(meetingDetails.startDate).toLocaleString()}</p>
        <p><strong>End:</strong> ${meetingDetails.endDate ? new Date(meetingDetails.endDate).toLocaleString() : 'Not set'}</p>
      `;
    }

    // 1. Send notification to Admin
    await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>', // Resend sandbox default
      to: adminEmail,
      subject: `New Contact Form Submission: ${firstName} ${lastName}`,
      html: htmlContent,
    });

    // 2. Send auto-reply to User
    await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: email,
      subject: `Thank you for contacting us, ${firstName}!`,
      html: `
        <h2>Hi ${firstName},</h2>
        <p>Thank you for reaching out! We have received your request for <strong>${service}</strong>.</p>
        <p>Our team will review your message and get back to you shortly.</p>
        <br />
        <p>Best regards,<br/>The Mobility Clinic Team</p>
      `,
    });

    return res.status(200).json({ success: true, message: 'Emails sent successfully' });
  } catch (error: any) {
    console.error('Error sending email:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
