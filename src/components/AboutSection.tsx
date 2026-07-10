import React from 'react';
import { ArrowRight, ShieldCheck, Heart, UserPlus } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-[#111611] text-white py-24 lg:py-32 overflow-hidden border-t border-white/10">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#0EA5E9] rounded-full mix-blend-screen filter blur-[150px] opacity-20"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Images & Graphics */}
          <div className="relative">
            <div className="aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-neutral-900 border border-white/10 relative shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1551076805-e1869043e560?auto=format&fit=crop&w=800&q=80" 
                alt="Hospital Staff" 
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111611] via-transparent to-transparent"></div>
            </div>

            {/* Floating Card */}
            <div className="relative sm:absolute -bottom-4 sm:-bottom-8 left-4 right-4 sm:left-auto sm:-right-8 md:-right-12 bg-white text-[#111611] p-5 sm:p-6 rounded-3xl shadow-2xl border border-neutral-100 max-w-none sm:max-w-[240px] mt-4 sm:mt-0">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-[#0EA5E9]/10 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#0EA5E9]" />
                </div>
                <h3 className="font-bold text-lg">Trusted Care</h3>
              </div>
              <p className="text-sm text-neutral-600 font-medium leading-relaxed">
                Over a decade of excellence in advanced mobility recovery and orthopedic rehabilitation.
              </p>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="flex flex-col items-start text-left">
            <span className="text-[#0EA5E9] text-sm font-bold tracking-[0.2em] uppercase mb-4 font-mono">
              About Us
            </span>

            <p className="text-lg text-white/60 mb-8 leading-relaxed max-w-xl">
              We seamlessly merge state-of-the-art medical infrastructure with compassionate, highly personalized patient care. Our global team of specialists utilizes data-driven analytics to accelerate your journey to total health.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 w-full">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <Heart className="w-6 h-6 text-[#0EA5E9] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white text-lg">Patient First</h4>
                  <p className="text-sm text-white/50 mt-1">Dedicated to your comfort and absolute recovery.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <UserPlus className="w-6 h-6 text-[#0EA5E9] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white text-lg">Elite Network</h4>
                  <p className="text-sm text-white/50 mt-1">Access to top-tier global medical professionals.</p>
                </div>
              </div>
            </div>

            <a 
              href="/patient" 
              className="inline-flex items-center justify-center gap-3 bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-bold text-lg py-4 px-8 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(14,165,233,0.3)] group"
            >
              Access Patient Portal 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
