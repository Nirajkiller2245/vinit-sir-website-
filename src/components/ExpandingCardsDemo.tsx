import {
  Activity,
  ShieldCheck,
  Building2,
  Cpu,
  Users,
} from "lucide-react";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";

const serviceCards: CardItem[] = [
  {
    id: "joint-replacement-surgery",
    title: "Joint Replacement Surgery",
    description:
      "Advanced Arthroplasty for knee and hip pain. Minimally invasive techniques with rapid recovery protocols.",
    imgSrc:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80&fm=webp",
    icon: <Activity size={24} />,
    linkHref: "/blog/joint-replacement-surgery",
  },
  {
    id: "trauma-and-fracture",
    title: "Trauma & Fracture Management",
    description:
      "Expert management of complex bone injuries, sports trauma, and emergency fracture realignments.",
    imgSrc:
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80&fm=webp",
    icon: <ShieldCheck size={24} />,
    linkHref: "/blog/trauma-and-fracture",
  },
  {
    id: "spine-surgery-consultation",
    title: "Spine Surgery & Consultations",
    description:
      "Permanent solutions for lower back pain, sciatica, and slipped discs using micro-endoscopic techniques.",
    imgSrc:
      "https://images.unsplash.com/photo-1559757175-9b813b5ee08b?auto=format&fit=crop&w=1200&q=80&fm=webp",
    icon: <Building2 size={24} />,
    linkHref: "/blog/spine-surgery-consultation",
  },
  {
    id: "arthroscopy-sports-injuries",
    title: "Arthroscopy & Sports Injuries",
    description:
      "Key-hole surgery for ACL tears and joint issues. Scarless treatment to get athletes back to peak performance.",
    imgSrc:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80&fm=webp",
    icon: <Cpu size={24} />,
    linkHref: "/blog/arthroscopy-sports-injuries",
  },
];

export default function ExpandingCardsDemo() {
  return (
    <div className="flex w-full flex-col items-center justify-center space-y-10 py-12">
      <div className="text-center w-full">
        <span className="text-[11px] font-black text-neutral-400 tracking-widest mb-3 block uppercase font-mono">
          • Our Capabilities
        </span>
        <h2 className="text-3xl md:text-[2.6rem] font-bold text-[#111611] tracking-tight leading-[1.1]" style={{ letterSpacing: '-0.025em' }}>
          Explore Our Core Services
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-[13px] md:text-[14px] text-neutral-500 leading-relaxed font-normal">
          Hover or click on a capability below to discover how we facilitate seamless integration between legal compliance and clinical operations.
        </p>
      </div>
      <ExpandingCards items={serviceCards} defaultActiveIndex={0} />
    </div>
  );
}
