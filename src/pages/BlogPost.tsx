import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Header } from '../components/ui/header-3';
import { Footer } from '../components/FooterDemo';
import { blogPostsData } from '../data/blogPosts';
import { Facebook, Twitter, Linkedin, Link as LinkIcon, ArrowLeft, ArrowRight, Github } from 'lucide-react';
import { MeetingScheduler } from '../components/ui/meeting-scheduler';
import { GlassmorphismProfileCard } from '../components/ui/profile-card-1';
import FAQs from '../components/ui/text-reveal-faqs';

export default function BlogPost() {
  const { id } = useParams();
  const post = blogPostsData.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const drVinitProfileProps = {
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
    name: 'Dr. Vinit Yadav',
    title: 'Orthopaedic Surgeon',
    bio: 'Specialist in Arthroplasty, Trauma, and Spine surgery. Committed to delivering advanced, pain-free mobility.',
    socialLinks: [
      { id: 'linkedin', icon: Linkedin, label: 'LinkedIn', href: '#' },
      { id: 'twitter', icon: Twitter, label: 'Twitter', href: '#' },
      { id: 'facebook', icon: Facebook, label: 'Facebook', href: '#' },
    ],
    actionButton: {
      text: 'View Profile',
      href: '/about',
    },
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#111611] font-sans flex flex-col">
        <Header />
        <main className="flex-grow pt-40 px-6 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
          <Link to="/blog" className="text-[#0EA5E9] hover:underline font-medium flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111611] font-sans flex flex-col selection:bg-[#0EA5E9] selection:text-white">
      <Header />
      
      <main className="flex-grow flex flex-col pb-24">
        {/* Massive Hero Section */}
        <section className="relative w-full h-[70vh] md:h-[80vh] flex flex-col justify-end overflow-hidden">
          <img 
            src={post.img} 
            alt={post.title} 
            className="absolute inset-0 w-full h-full object-cover transform scale-105 motion-safe:animate-[slowZoom_20s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111611] via-[#111611]/60 to-transparent"></div>
          
          <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 md:pb-24">
            <Link to="/blog" className="inline-flex items-center text-white/70 hover:text-white text-sm font-bold tracking-widest uppercase mb-8 transition-colors border border-white/10 hover:border-white/30 hover:bg-white/5 px-5 py-2.5 rounded-full backdrop-blur-md">
              <ArrowLeft className="w-4 h-4 mr-2" /> All Articles
            </Link>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-white/70 mb-6 font-medium">
              <span className="bg-[#0EA5E9]/20 text-[#0EA5E9] px-3 py-1 rounded-full border border-[#0EA5E9]/30">Orthopaedics</span>
              <span>{post.date}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/30"></span>
              <span>{post.readTime}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-[5rem] font-black text-white tracking-tighter leading-[1.05] drop-shadow-2xl max-w-5xl">
              {post.title}
            </h1>
          </div>
        </section>

        {/* Premium Layout: Sidebar + Main Content */}
        <section className="w-full max-w-6xl mx-auto px-6 pt-16 md:pt-24 flex flex-col lg:flex-row gap-16 relative">
          
          {/* Left Sidebar (Sticky) */}
          <aside className="lg:w-1/4 hidden lg:flex flex-col gap-12 relative">
            <div className="sticky top-32 flex flex-col gap-8">
              <GlassmorphismProfileCard {...drVinitProfileProps} />
            </div>
          </aside>

          {/* Main Article Content */}
          <article className="lg:w-3/4 max-w-3xl">
            <p className="text-xl md:text-2xl font-medium text-neutral-600 leading-relaxed mb-12 border-b border-neutral-200 pb-12">
              {post.summary}
            </p>
            
            <div className="prose prose-lg md:prose-xl prose-neutral max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-[#0EA5E9] prose-p:text-neutral-700 prose-p:font-medium">
              {post.content}
            </div>

            {/* Mobile/Tablet Author Block (Hidden on Desktop) */}
            <div className="lg:hidden mt-16">
               <GlassmorphismProfileCard {...drVinitProfileProps} />
            </div>
            
            {/* Meeting Scheduler Integration (Right Side layout) */}
            <div className="mt-20 pt-16 border-t border-neutral-200 flex flex-col xl:flex-row gap-10 items-start">
               <div className="xl:w-1/3 flex flex-col">
                 <h2 className="text-3xl font-black text-[#111611] tracking-tight mb-4">Confirm Your Booking</h2>
                 <p className="text-neutral-500 leading-relaxed mb-6">
                   Ready to take the next step towards a pain-free life? Select a convenient date and time on the calendar to schedule a direct consultation with Dr. Vinit Yadav.
                 </p>
                 <div className="p-6 bg-[#0EA5E9]/5 rounded-2xl border border-[#0EA5E9]/10">
                   <h4 className="font-bold text-[#111611] mb-2">What to expect:</h4>
                   <ul className="text-sm text-neutral-600 space-y-2">
                     <li>✓ 30-minute deep diagnostic session</li>
                     <li>✓ Personalized treatment roadmap</li>
                     <li>✓ Priority clinic access</li>
                   </ul>
                 </div>
               </div>
               
               <div className="xl:w-2/3 w-full">
                 <MeetingScheduler 
                    title="Select Date & Time"
                    description="Choose your preferred slot below"
                    scheduleButtonText="Confirm Booking"
                    onSchedule={(details) => {
                       alert(`Booking Confirmed!\nDate: ${details.startDate?.toLocaleDateString()}`);
                    }}
                    onCancel={() => {}}
                 />
               </div>
            </div>

            {/* Call to Action Section */}
            <div className="mt-20 p-10 md:p-14 bg-gradient-to-br from-[#111611] to-neutral-900 rounded-[3rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#0EA5E9]/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000"></div>
               <h3 className="text-3xl md:text-4xl font-black text-white mb-4 relative z-10">Ready to live pain-free?</h3>
               <p className="text-neutral-400 text-lg mb-8 relative z-10 max-w-xl">
                 Don't let joint pain dictate your life. Book a consultation with Dr. Vinit Yadav today and take the first step towards a full recovery.
               </p>
               <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#0EA5E9] text-white font-bold rounded-xl shadow-lg hover:shadow-[#0EA5E9]/25 hover:-translate-y-1 transition-all relative z-10 text-lg">
                 Book Appointment <ArrowRight className="w-5 h-5" />
               </Link>
            </div>
          </article>
          
        </section>
      </main>

      <Footer />
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slowZoom {
          0% { transform: scale(1.05); }
          100% { transform: scale(1.15); }
        }
      `}} />
    </div>
  );
}
