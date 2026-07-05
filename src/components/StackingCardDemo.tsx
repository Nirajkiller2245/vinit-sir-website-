"use client";
import Component from "@/components/ui/stacking-card";

const projects = [
  {
    title: "Clinical Pathway Automation",
    description:
      "A complete reimagining of the standard clinical pipeline. We partnered with top-tier hospitals to automate patient intake and diagnostic routing, reducing wait times by 40%.",
    link: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop",
    color: "#e2e8f0", // Very light neutral
  },
  {
    title: "Legal Document Synthesis",
    description:
      "Transforming discovery with AI-driven document synthesis. Our engine processed over 2 million legal pages for a high-profile merger in under 48 hours, with zero compliance flags.",
    link: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1200&auto=format&fit=crop",
    color: "#f1f5f9", // Another light neutral
  },
  {
    title: "Enterprise Data Warehousing",
    description:
      "Building the infrastructure of tomorrow. We deployed a hyper-scalable data lake architecture capable of handling 5 petabytes of active structured medical records securely.",
    link: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
    color: "#f8fafc", // Off white
  },
  {
    title: "Surgical Resource Allocation",
    description:
      "Optimization at its finest. By predicting operating room usage with 98% accuracy, our suite saved clinical boards an average of $2.1M annually in operational waste.",
    link: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop",
    color: "#e0f2fe", // Very light blue tint
  },
];

export default function StackingCardDemo() {
  return (
    <section className="w-full relative z-20">
      <Component projects={projects} />
    </section>
  );
}
