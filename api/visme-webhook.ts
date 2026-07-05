import { supabase } from '../src/lib/supabaseClient';

export default async function handler(req: any, res: any) {
  // CORS headers just in case Visme requires preflight checks
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed. Use POST.' });
  }

  try {
    if (!supabase) throw new Error("Supabase client is not initialized.");

    const payload = req.body || {};

    // Attempt to map common field names sent by external forms
    // We encourage the user to map Visme webhook keys to "fullName", "email", and "phone"
    const fullName = payload.fullName || payload.name || payload.FirstName || payload.first_name || 'Visme User';
    const email = payload.email || payload.Email || 'No Email Provided';
    const phone = payload.phone || payload.Phone || payload.phoneNumber || 'N/A';
    
    // We dump the entire raw payload into the "condition" column
    // so no data is ever lost, even if Visme sends weird field IDs like "field_123"
    const condition = `[Visme Form Submission]\n\nRaw Data:\n${JSON.stringify(payload, null, 2)}`;
    
    const newPatient = {
      fullName,
      email,
      phone,
      dob: new Date().toISOString().split('T')[0], // Default DOB to today since Visme might not ask for it
      condition,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    const { data, error } = await supabase.from('patients').insert([newPatient]);
    
    if (error) {
      console.error("Supabase Error:", error);
      return res.status(500).json({ error: error.message });
    }

    return res.status(200).json({ success: true, message: 'Visme data securely inserted into Supabase Admin Panel' });
  } catch (err: any) {
    console.error("Webhook Error:", err);
    return res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
}
