"use client";
import { FeatureCarousel } from "@/components/ui/feature-carousel";

export default function FeatureCarouselDemo() {
  return (
    <section className="w-full bg-[#FAF9F6] text-[#1a2219] py-18 px-0 md:px-0 border-t border-neutral-200/40" id="trusted">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8 mb-8 px-6">
        <div className="text-center max-w-2xl">
          <span className="text-[11px] font-black text-neutral-400 tracking-widest mb-2 block uppercase font-mono">• Automation At Scale</span>
          <h3 className="text-2xl md:text-3.5xl font-bold text-[#111611]" style={{ letterSpacing: '-0.02em' }}>
            Why Choose Us
          </h3>
          <p className="text-xs text-neutral-500 max-w-md mx-auto mt-2 leading-relaxed">
            Delivering precision, security, and world-class tools to empower your digital pipelines.
          </p>
        </div>
      </div>
      <FeatureCarousel />
    </section>
  );
}
