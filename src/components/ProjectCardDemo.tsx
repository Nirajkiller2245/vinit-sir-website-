import { ProjectCard } from "@/components/ui/project-card";

export default function ProjectCardDemo() {
  return (
    <div className="flex w-full flex-col items-center justify-center space-y-12">
      <div className="text-center w-full">
        <span className="text-[11px] font-black text-neutral-400 tracking-widest mb-3 block uppercase font-mono">
          • Featured Work
        </span>
        <h2 className="text-3xl md:text-[2.6rem] font-bold text-[#111611] tracking-tight leading-[1.1]" style={{ letterSpacing: '-0.025em' }}>
          Recent Success Stories
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-[13px] md:text-[14px] text-neutral-500 leading-relaxed font-normal">
          See how our AI-powered platforms and integrated workflows have accelerated compliance and clinical outcomes for our top partners.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto w-full">
        <ProjectCard
          title="MediSync Automation"
          description="A fully integrated patient data pipeline that reduced administrative overhead by 40% and improved compliance accuracy across 5 hospitals."
          imgSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
          link="#"
        />
        <ProjectCard
          title="Legal AI Assistant"
          description="A secure document-parsing AI built for corporate legal teams, capable of reviewing medical malpractice claims in seconds with full HIPAA compliance."
          imgSrc="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80"
          link="#"
        />
        <ProjectCard
          title="Apex Health Dashboard"
          description="A dynamic executive dashboard delivering real-time clinical insights and operational analytics to hospital administrators."
          imgSrc="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80"
          link="#"
        />
      </div>
    </div>
  );
}
