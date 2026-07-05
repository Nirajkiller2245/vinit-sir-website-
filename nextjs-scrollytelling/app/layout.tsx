import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mobility Clinic - Scrollytelling Experience',
  description: 'A visual study in skeletal disassembly & biological integration.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
