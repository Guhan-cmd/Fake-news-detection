"use client"

import React from 'react';
import { 
  Monitor, 
  Radio, 
  Globe, 
  MessageCircle, 
  Newspaper, 
  Smartphone,
  ShieldCheck
} from 'lucide-react';

export const SpinningLogos: React.FC = () => {
  const radiusToCenterOfIcons = 160;
  const iconWrapperWidth = 50;
  const ringPadding = 20;

  const toRadians = (degrees: number): number => (Math.PI / 180) * degrees;

  const logos = [
    { Icon: Globe, className: 'bg-indigo-600/20 text-indigo-400 border-indigo-400/30', name: 'Web' },
    { Icon: Monitor, className: 'bg-blue-600/20 text-blue-400 border-blue-400/30', name: 'Social' },
    { Icon: Radio, className: 'bg-red-600/20 text-red-400 border-red-400/30', name: 'Broadcast' },
    { Icon: MessageCircle, className: 'bg-orange-600/20 text-orange-400 border-orange-400/30', name: 'Forums' },
    { Icon: Newspaper, className: 'bg-emerald-600/20 text-emerald-400 border-emerald-400/30', name: 'News Sites' },
    { Icon: Smartphone, className: 'bg-slate-600/20 text-slate-400 border-slate-400/30', name: 'Mobile' },
  ];

  return (
    <div className="flex flex-col justify-center items-center py-16 px-4 bg-black overflow-visible relative min-h-[600px]">
      <div className="mb-20">
        <p className="text-center text-sm font-bold uppercase tracking-[0.34em] text-indigo-300 mb-2 whitespace-nowrap">Platform Agnostic</p>
        <h2 className="text-center text-3xl font-semibold text-white whitespace-nowrap">Global Input Ingestion</h2>
      </div>

      <div
        style={{
          width: radiusToCenterOfIcons * 2 + iconWrapperWidth + ringPadding,
          height: radiusToCenterOfIcons * 2 + iconWrapperWidth + ringPadding,
        }}
        className="relative rounded-full border border-white/10 shrink-0"
      >
        <div className="absolute inset-0 animate-spin-slow">
          {logos.map((logo, index) => {
            const angle = (360 / logos.length) * index;
            const IconComp = logo.Icon;
            return (
              <div
                key={index}
                style={{
                  top: `calc(50% - ${iconWrapperWidth / 2}px + ${radiusToCenterOfIcons * Math.sin(toRadians(angle))}px)`,
                  left: `calc(50% - ${iconWrapperWidth / 2}px + ${radiusToCenterOfIcons * Math.cos(toRadians(angle))}px)`,
                  width: iconWrapperWidth,
                  height: iconWrapperWidth,
                }}
                className={`absolute flex items-center justify-center rounded-full shadow-lg border backdrop-blur-md animate-spin-reverse ${logo.className}`}
                aria-label={`${logo.name} logo`}
              >
                <IconComp className="w-5 h-5" />
              </div>
            );
          })}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-black rounded-full w-3/5 h-3/5 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.15)] border border-emerald-500/20">
            <ShieldCheck className="w-12 h-12 text-emerald-400 mb-2" />
            <span className="text-sm font-bold text-emerald-300 tracking-widest uppercase">
              Core Engine
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
