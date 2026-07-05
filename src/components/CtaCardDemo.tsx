import { useState } from "react";
import { CtaCard } from "@/components/ui/call-to-action-cta";

export default function CtaCardDemo() {
  const [submitted, setSubmitted] = useState(false);

  const handleSignUp = (email: string) => {
    setSubmitted(true);
    // You can handle the email submission to your backend here
  };

  return (
    <section className="w-full bg-[#FAF9F6] py-20 px-6 md:px-16" id="cta-collaboration">
      <div className="max-w-7xl mx-auto">
        {!submitted ? (
          <CtaCard
            title="Let's Collaborate to Bring Your Vision"
            description="Partner with Kyealta's digital architects to streamline clinical pipelines, implement robust analysis, and optimize metrics with ultimate precision."
            buttonText="Join Now"
            inputPlaceholder="Type your email address..."
            imageSrc="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop"
            onButtonClick={handleSignUp}
          />
        ) : (
          <div className="w-full rounded-[3.2rem] border border-[#252f25]/30 bg-[#111611] text-white shadow-2xl p-8 sm:p-16 flex flex-col items-center justify-center text-center animate-fade-in">
             <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#0082e6]/10 border border-[#0082e6]/30 text-[#0082e6] mb-6">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                  <path d="M5 13L9 17L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-white mb-4">Incredible, welcome aboard!</h3>
              <p className="text-neutral-400 text-base max-w-md">
                We've received your request. Our digital architects will send custom project guidelines to your inbox shortly. Let's build something exceptional.
              </p>
          </div>
        )}
      </div>
    </section>
  );
}
