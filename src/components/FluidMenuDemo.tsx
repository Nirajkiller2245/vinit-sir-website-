"use client"

import { MenuItem, MenuContainer } from "@/components/ui/fluid-menu"
import { Menu as MenuIcon, X, Home, Building2, Users, Activity } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function FluidMenuDemo() {
  const navigate = useNavigate();

  return (
    <div className="relative z-[100] group/fluid">
      <MenuContainer>
        <MenuItem 
          icon={
            <div className="relative w-6 h-6">
              <div className="absolute inset-0 transition-all duration-300 ease-in-out origin-center opacity-100 scale-100 rotate-0 [div[data-expanded=true]_&]:opacity-0 [div[data-expanded=true]_&]:scale-0 [div[data-expanded=true]_&]:rotate-180 text-[#0082e6]">
                <MenuIcon size={24} strokeWidth={2} />
              </div>
              <div className="absolute inset-0 transition-all duration-300 ease-in-out origin-center opacity-0 scale-0 -rotate-180 [div[data-expanded=true]_&]:opacity-100 [div[data-expanded=true]_&]:scale-100 [div[data-expanded=true]_&]:rotate-0 text-[#111611]">
                <X size={24} strokeWidth={2} />
              </div>
            </div>
          } 
        />
        <MenuItem 
          icon={<Home size={24} strokeWidth={1.5} className="text-[#111611] transition-colors group-hover:text-[#0082e6]" />} 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
        <MenuItem 
          icon={<Building2 size={24} strokeWidth={1.5} className="text-[#111611] transition-colors group-hover:text-[#0082e6]" />} 
          onClick={() => navigate('/about')}
        />
        <MenuItem 
          icon={<Activity size={24} strokeWidth={1.5} className="text-[#111611] transition-colors group-hover:text-[#0082e6]" />} 
          onClick={() => {
            const el = document.getElementById('services');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <MenuItem 
          icon={<Users size={24} strokeWidth={1.5} className="text-[#111611] transition-colors group-hover:text-[#0082e6]" />} 
          onClick={() => {
            const el = document.getElementById('stats');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </MenuContainer>
    </div>
  )
}
