"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { MapPin } from "lucide-react";

interface GlobalMapProps {
  locations?: { lat: number; lng: number; title: string; subtitle: string }[];
}

export default function GlobalPresenceMap({ locations }: GlobalMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  const defaultLocations = locations || [
    { lat: 25.3050947, lng: 82.9677069, title: "Mobility Clinic", subtitle: "Varanasi" },
  ];

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    mapRef.current = new maplibregl.Map({
      container: mapContainerRef.current,
      style: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json", // Minimal, clean map style matching the light theme
      center: [82.9677069, 25.3050947], // Centered over Varanasi
      zoom: 13,
      interactive: false, // Turn off zooming/panning to keep it clean as a background element
    });

    // Add markers
    defaultLocations.forEach((loc) => {
      // Create custom marker element
      const el = document.createElement("div");
      el.className = "flex flex-col items-center group cursor-pointer relative";
      
      const pin = document.createElement("div");
      pin.className = "w-4 h-4 bg-[#0082e6] rounded-full shadow-lg border-2 border-white relative z-10 flex items-center justify-center";
      
      const pulse = document.createElement("div");
      pulse.className = "absolute w-4 h-4 bg-[#0082e6] rounded-full animate-ping opacity-75";

      el.appendChild(pulse);
      el.appendChild(pin);

      // Add a popup on hover (using pure CSS/HTML for simplicity)
      const popup = document.createElement("div");
      popup.className = "absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-2xl shadow-xl border border-neutral-200/50 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none w-max flex flex-col items-center z-20";
      
      popup.innerHTML = `
        <div class="text-[11px] font-black text-[#111611] tracking-tight whitespace-nowrap">${loc.title}</div>
        <div class="text-[9px] text-[#0082e6] uppercase tracking-widest font-bold mt-0.5 whitespace-nowrap">${loc.subtitle}</div>
        <div class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-neutral-200/50 rotate-45"></div>
      `;
      
      el.appendChild(popup);

      if (mapRef.current) {
        new maplibregl.Marker({ element: el })
          .setLngLat([loc.lng, loc.lat])
          .addTo(mapRef.current);
      }
    });

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [defaultLocations]);

  return (
    <div className="w-full flex flex-col items-center justify-center py-24 space-y-12">
      <div className="text-center w-full px-6">
        <span className="text-[11px] font-black text-[#0082e6] tracking-widest mb-3 block uppercase font-mono">
          • Our Location
        </span>
        <h2 className="text-3xl md:text-[2.6rem] font-bold text-[#111611] tracking-tight leading-[1.1]" style={{ letterSpacing: '-0.025em' }}>
          Visit the Mobility Clinic
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-[13px] md:text-[14px] text-neutral-500 leading-relaxed font-normal">
          Located centrally to provide you with the best in joint replacement and medical care. Stop by for a consultation.
        </p>
      </div>

      <div className="w-full max-w-6xl mx-auto px-6 relative">
        <div className="w-full h-[280px] sm:h-[380px] md:h-[500px] rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-neutral-200/50 shadow-sm relative bg-[#FAF9F6]">
          <div ref={mapContainerRef} className="absolute inset-0 w-full h-full outline-none" />
          
          {/* Edge gradient overlays to seamlessly blend map into background */}
          <div className="absolute inset-0 shadow-inner pointer-events-none rounded-[2.5rem]" />
        </div>
      </div>
    </div>
  );
}
