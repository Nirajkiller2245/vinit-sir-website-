import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export const GlassmorphismProfileCard = ({
  avatarUrl,
  name,
  title,
  bio,
  socialLinks = [],
  actionButton,
}: {
  avatarUrl: string;
  name: string;
  title: string;
  bio: string;
  socialLinks?: any[];
  actionButton: any;
}) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <div className="relative w-full max-w-sm">
      <div 
        className="relative flex flex-col items-center p-8 rounded-3xl border transition-all duration-500 ease-out backdrop-blur-xl bg-white/60 border-neutral-200"
        style={{
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)',
        }}
      >
        <div className="w-24 h-24 mb-4 rounded-full p-1 border-2 border-[#0EA5E9]/30">
          <img 
            src={avatarUrl} 
            alt={`${name}'s Avatar`}
            className="w-full h-full rounded-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).onerror = null; (e.target as HTMLImageElement).src = `https://placehold.co/96x96/0ea5e9/white?text=${name.charAt(0)}`; }}
          />
        </div>

        <h2 className="text-2xl font-bold text-[#111611]">{name}</h2>
        <p className="mt-1 text-sm font-medium text-[#0EA5E9]">{title}</p>
        <p className="mt-4 text-center text-sm leading-relaxed text-neutral-600">{bio}</p>

        <div className="w-1/2 h-px my-6 rounded-full bg-neutral-200" />

        <div className="flex items-center justify-center gap-3">
          {socialLinks.map((item) => (
            <SocialButton key={item.id} item={item} setHoveredItem={setHoveredItem} hoveredItem={hoveredItem} />
          ))}
        </div>

        <ActionButton action={actionButton} />
      </div>
      
      <div className="absolute inset-0 rounded-3xl -z-10 transition-all duration-500 ease-out blur-2xl opacity-20 bg-gradient-to-r from-[#0EA5E9]/50 to-emerald-500/50" />
    </div>
  );
};

const SocialButton = ({ item, setHoveredItem, hoveredItem }: any) => (
  <div className="relative">
    <a
      href={item.href}
      onClick={(e) => e.preventDefault()}
      className="relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ease-out group overflow-hidden bg-neutral-100 hover:bg-neutral-200"
      onMouseEnter={() => setHoveredItem(item.id)}
      onMouseLeave={() => setHoveredItem(null)}
      aria-label={item.label}
    >
      <div className="relative z-10 flex items-center justify-center">
        <item.icon size={18} className="transition-all duration-200 ease-out text-neutral-500 group-hover:text-[#0EA5E9]" />
      </div>
    </a>
    <Tooltip item={item} hoveredItem={hoveredItem} />
  </div>
);

const ActionButton = ({ action }: any) => (
  <a
    href={action.href}
    className="flex items-center gap-2 px-6 py-3 mt-8 rounded-full font-semibold text-sm backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 active:scale-95 group bg-[#0EA5E9] text-white"
    style={{ boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)' }}
  >
    <span>{action.text}</span>
    <ArrowUpRight size={16} className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </a>
);

const Tooltip = ({ item, hoveredItem }: any) => (
  <div 
    role="tooltip"
    className={`absolute -top-10 left-1/2 -translate-x-1/2 z-50 px-2.5 py-1 rounded-md backdrop-blur-md border text-[10px] font-bold whitespace-nowrap transition-all duration-300 ease-out pointer-events-none bg-[#111611] text-white border-neutral-800 ${hoveredItem === item.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
    style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
  >
    {item.label}
    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#111611] border-b border-r border-neutral-800" />
  </div>
);
