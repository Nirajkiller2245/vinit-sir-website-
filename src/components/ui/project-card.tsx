import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils"; 

export interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imgSrc: string;
  title: string;
  description: string;
  link: string;
  linkText?: string;
}

const ProjectCard = React.forwardRef<HTMLDivElement, ProjectCardProps>(
  ({ className, imgSrc, title, description, link, linkText = "View Case Study", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-neutral-200/50 bg-white text-[#111611] shadow-3xs transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-xl hover:border-[#0082e6]/30",
          className
        )}
        {...props}
      >
        {/* Card Image Section */}
        <div className="aspect-video overflow-hidden">
          <img
            src={imgSrc}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Card Content Section */}
        <div className="flex flex-1 flex-col p-7 text-left">
          <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-[#0082e6] tracking-tight" style={{ letterSpacing: '-0.015em' }}>
            {title}
          </h3>
          <p className="mt-3 flex-1 text-[13px] text-neutral-500 leading-relaxed font-medium">{description}</p>
          
          {/* Card Link/CTA */}
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/button mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#0082e6] transition-all duration-300 hover:text-[#005cb3]"
            onClick={(e) => e.stopPropagation()} 
          >
            {linkText}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/button:translate-x-1" />
          </a>
        </div>
      </div>
    );
  }
);
ProjectCard.displayName = "ProjectCard";

export { ProjectCard };
