import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import { Resend } from 'resend';

function apiDevPlugin() {
  return {
    name: 'api-dev-plugin',
    configureServer(server: any) {
      server.middlewares.use('/api/submit-contact', (req: any, res: any, next: any) => {
        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk: any) => {
            body += chunk.toString();
          });
          req.on('end', async () => {
            try {
              const data = JSON.parse(body);
              const resend = new Resend(process.env.RESEND_API_KEY || 're_92XTQY9B_2e57hkYSp2DFVYQTK6AknEey');
              
              const adminEmail = 'ag9393175@gmail.com';
              let htmlContent = `
                <h2>New Contact Request</h2>
                <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Service:</strong> ${data.service}</p>
                <p><strong>Message:</strong></p>
                <p>${data.message}</p>
              `;

              if (data.meetingDetails) {
                htmlContent += `
                  <h3>Meeting Request Details</h3>
                  <p><strong>Start:</strong> ${new Date(data.meetingDetails.startDate).toLocaleString()}</p>
                  <p><strong>End:</strong> ${data.meetingDetails.endDate ? new Date(data.meetingDetails.endDate).toLocaleString() : 'Not set'}</p>
                `;
              }

              await resend.emails.send({
                from: 'Acme <onboarding@resend.dev>',
                to: adminEmail,
                subject: `New Contact Form Submission: ${data.firstName} ${data.lastName}`,
                html: htmlContent,
              });

              await resend.emails.send({
                from: 'Acme <onboarding@resend.dev>',
                to: data.email,
                subject: `Thank you for contacting us, ${data.firstName}!`,
                html: `
                  <h2>Hi ${data.firstName},</h2>
                  <p>Thank you for reaching out! We have received your request for <strong>${data.service}</strong>.</p>
                  <p>Our team will review your message and get back to you shortly.</p>
                  <br />
                  <p>Best regards,<br/>The Mobility Clinic Team</p>
                `,
              });

              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, message: 'Emails sent successfully' }));
            } catch (err: any) {
              console.error(err);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err.message }));
            }
          });
        } else {
          next();
        }
      });
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiDevPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
