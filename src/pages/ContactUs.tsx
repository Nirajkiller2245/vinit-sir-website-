import React, { useState } from 'react';
import { Header } from '../components/ui/header-3';
import { Footer } from '../components/FooterDemo';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Globe } from '../components/ui/globe';
import { MeetingScheduler } from '../components/ui/meeting-scheduler';

export default function ContactUs() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [meetingDetails, setMeetingDetails] = useState<{startDate: Date | null, endDate: Date | null, aiNotes: boolean} | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/submit-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          service,
          message,
          meetingDetails
        }),
      });
      const data = await response.json();
      if (data.success) {
        alert('Thank you! Your message has been sent successfully.');
        setFirstName('');
        setLastName('');
        setEmail('');
        setService('');
        setMessage('');
        setMeetingDetails(null);
      } else {
        alert('Error sending message: ' + data.error);
      }
    } catch (error) {
      console.error(error);
      alert('An unexpected error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF9F6] text-[#111611] font-sans flex flex-col overflow-x-hidden selection:bg-[#0EA5E9]/20 selection:text-[#111611]">
      
      <Header />

      <main className="flex-grow pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 relative z-10">
        <section className="py-10">
          <div className="container max-w-7xl mx-auto">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 mb-8 justify-center lg:justify-start w-full lg:w-auto">
              <span className="text-[11px] font-black text-[#0EA5E9] tracking-widest uppercase font-mono">
                • Connect With Us
              </span>
            </div>

            <div className="mx-auto flex flex-col justify-between gap-16 lg:flex-row lg:gap-20">
              
              {/* LEFT COLUMN: Text and Info */}
              <div className="flex flex-col gap-10 lg:w-5/12">
                <div className="text-center lg:text-left">
                  <h1 className="mb-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#111611] leading-tight" style={{ letterSpacing: '-0.025em' }}>
                    Connect with <br className="hidden lg:block"/> The Mobility Clinic
                  </h1>
                  <p className="text-lg text-neutral-500 font-medium max-w-md mx-auto lg:mx-0">
                    We are available for questions, feedback, or scheduling appointments. Let us know how we can help you move freely again!
                  </p>
                </div>
                
                <div className="mx-auto w-full max-w-md lg:mx-0 flex flex-col gap-5">
                  
                  {/* Light Theme Info Cards */}
                  <div className="bg-white p-6 rounded-2xl border border-neutral-200/60 shadow-lg shadow-neutral-200/20 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-[#0EA5E9]/10 text-[#0EA5E9] flex items-center justify-center border border-[#0EA5E9]/20">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#111611] mb-1">Clinic Location</h3>
                      <p className="text-sm text-neutral-500 font-medium">
                        Lahartara Rd, Manduwadih, Shivdaspur<br/>Varanasi, Uttar Pradesh 221103
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-neutral-200/60 shadow-lg shadow-neutral-200/20 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-[#0EA5E9]/10 text-[#0EA5E9] flex items-center justify-center border border-[#0EA5E9]/20">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#111611] mb-1">Phone</h3>
                      <p className="text-sm text-neutral-500 font-medium">+91 123 456 7890</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-neutral-200/60 shadow-lg shadow-neutral-200/20 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-[#0EA5E9]/10 text-[#0EA5E9] flex items-center justify-center border border-[#0EA5E9]/20">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#111611] mb-1">Hours</h3>
                      <p className="text-sm text-neutral-500 font-medium">Mon - Sat: 09:00 AM - 08:00 PM</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* RIGHT COLUMN: The Form */}
              <div className="flex-1 lg:w-7/12">
                <form onSubmit={handleSubmit} className="bg-white flex flex-col gap-8 rounded-3xl border border-neutral-200/60 p-8 sm:p-10 shadow-xl shadow-neutral-200/30 w-full">
                  
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="grid w-full items-center gap-2">
                      <Label htmlFor="firstname" className="text-neutral-700 ml-1 font-semibold">First Name</Label>
                      <Input type="text" id="firstname" value={firstName} onChange={e => setFirstName(e.target.value)} required placeholder="First Name" className="bg-[#FAF9F6] border-neutral-200/80 text-[#111611] placeholder:text-neutral-400 h-12 rounded-xl focus-visible:ring-[#0EA5E9]" />
                    </div>
                    <div className="grid w-full items-center gap-2">
                      <Label htmlFor="lastname" className="text-neutral-700 ml-1 font-semibold">Last Name</Label>
                      <Input type="text" id="lastname" value={lastName} onChange={e => setLastName(e.target.value)} required placeholder="Last Name" className="bg-[#FAF9F6] border-neutral-200/80 text-[#111611] placeholder:text-neutral-400 h-12 rounded-xl focus-visible:ring-[#0EA5E9]" />
                    </div>
                  </div>
                  
                  <div className="grid w-full items-center gap-2">
                    <Label htmlFor="email" className="text-neutral-700 ml-1 font-semibold">Email</Label>
                    <Input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="Email Address" className="bg-[#FAF9F6] border-neutral-200/80 text-[#111611] placeholder:text-neutral-400 h-12 rounded-xl focus-visible:ring-[#0EA5E9]" />
                  </div>
                  
                  <div className="grid w-full items-center gap-2">
                    <Label htmlFor="service" className="text-neutral-700 ml-1 font-semibold">Service</Label>
                    <div className="relative">
                      <select 
                        id="service" 
                        value={service}
                        onChange={e => setService(e.target.value)}
                        required
                        className="w-full bg-[#FAF9F6] border border-neutral-200/80 text-[#111611] h-12 rounded-xl px-3 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-shadow"
                      >
                        <option value="" disabled className="text-neutral-400">Select a service or inquiry type</option>
                        <option value="physiotherapy">Physiotherapy & Rehabilitation</option>
                        <option value="sports-injury">Sports Injury Management</option>
                        <option value="post-surgery">Post-Surgery Recovery</option>
                        <option value="joint-pain">Joint & Muscle Pain Treatment</option>
                        <option value="posture">Posture & Ergonomic Correction</option>
                        <option value="geriatric">Geriatric Mobility Care</option>
                        <option value="general">General Inquiry</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-neutral-500">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid w-full gap-2">
                    <Label htmlFor="message" className="text-neutral-700 ml-1 font-semibold">Message</Label>
                    <Textarea id="message" value={message} onChange={e => setMessage(e.target.value)} required placeholder="Type your message here..." className="bg-[#FAF9F6] border-neutral-200/80 text-[#111611] placeholder:text-neutral-400 min-h-[150px] rounded-xl focus-visible:ring-[#0EA5E9] resize-y" />
                  </div>
                  
                  <div className="w-full mt-4">
                    <MeetingScheduler 
                      title="Schedule a Consultation"
                      description="Pick a date and time that works best for you."
                      scheduleButtonText="Confirm Time"
                      onSchedule={(details) => {
                        setMeetingDetails(details);
                        alert(`Time confirmed! Start: ${details.startDate?.toLocaleDateString()}`);
                      }}
                      onCancel={() => setMeetingDetails(null)}
                    />
                  </div>

                  <Button type="submit" disabled={isSubmitting} className="w-full h-12 rounded-xl bg-[#0EA5E9] text-white hover:bg-[#0EA5E9]/90 font-bold text-base mt-4 transition-transform hover:scale-[1.02] shadow-lg shadow-[#0EA5E9]/20">
                    {isSubmitting ? 'Sending...' : 'Send Message & Request Appointment'}
                  </Button>

                </form>
              </div>

            </div>

            {/* INTERACTIVE GLOBE */}
            <div className="w-full mt-24 flex flex-col items-center justify-center">
              <div className="text-center mb-12">
                <span className="text-[11px] font-black text-[#0EA5E9] tracking-widest uppercase font-mono mb-3 block">
                  • Global Reach
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#111611]">
                  Connected Worldwide
                </h2>
                <p className="text-neutral-500 mt-4 max-w-xl mx-auto font-medium">
                  We are proud to serve patients and collaborate with specialists across the globe, bringing world-class mobility care to you.
                </p>
              </div>
              <div className="w-full max-w-2xl mx-auto opacity-90 mix-blend-multiply">
                <Globe 
                  markers={[
                    { location: [25.3176, 82.9739], id: "varanasi", label: "Mobility Clinic" }
                  ]}
                  markerColor={[0.05, 0.64, 0.91]} // #0EA5E9 equivalent
                  arcColor={[0.05, 0.64, 0.91]}
                />
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
