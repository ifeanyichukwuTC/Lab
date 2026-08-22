import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { STUDIO_INFO } from '../data';
import { ArrowRight, Clock, MapPin, Award, ShieldCheck, Zap, Layers, Cpu, Sparkles, Terminal } from 'lucide-react';
import { TabId } from '../types';

interface OverviewProps {
  setActiveTab: (tab: TabId) => void;
}

export default function Overview({ setActiveTab }: OverviewProps) {
  const [lagosTime, setLagosTime] = useState<string>('');

  // Update Lagos, Nigeria Clock (WAT - UTC+1)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const lagosOffset = 1; // UTC+1
      const lagosDate = new Date(utc + (3600000 * lagosOffset));
      
      const hours = String(lagosDate.getHours()).padStart(2, '0');
      const minutes = String(lagosDate.getMinutes()).padStart(2, '0');
      const seconds = String(lagosDate.getSeconds()).padStart(2, '0');
      
      setLagosTime(`${hours}:${minutes}:${seconds} WAT`);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="overview-section" className="py-10 sm:py-12 md:py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full min-w-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center min-w-0">
        
        {/* Left Side: Professional Studio Content */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8 min-w-0">
          
          {/* Tag and Local Time */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 max-w-full min-w-0">
            <span className="max-w-full px-3 sm:px-3.5 py-1.5 bg-neutral-900/90 border border-neutral-800 rounded-full text-[10px] sm:text-[11px] font-mono font-medium tracking-wider sm:tracking-widest text-gold-300 uppercase flex items-center gap-1.5 sm:gap-2 shadow-sm shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse shrink-0" />
              <span>STUDIO PROFILE</span>
            </span>
            <span className="max-w-full px-3 sm:px-3.5 py-1.5 bg-neutral-900/90 border border-neutral-800 rounded-full text-[10px] sm:text-[11px] font-mono text-gray-400 flex items-center gap-1.5 sm:gap-2 shadow-sm shrink-0">
              <Clock className="w-3.5 h-3.5 text-gold-500 shrink-0" />
              <span>STUDIO CLOCK:</span>
              <span className="font-semibold text-white font-mono shrink-0">{lagosTime || '12:00:00 WAT'}</span>
            </span>
          </div>

          {/* Heading & Executive Subtitle */}
          <div className="space-y-3 sm:space-y-4 pt-1 min-w-0">
            <h1 className="font-display font-light text-2xl xs:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.12] sm:leading-[1.08] tracking-tight break-words max-w-full">
              Building Intelligent <br className="hidden sm:inline" />
              <span className="font-bold gold-gradient-text block sm:inline mt-1 sm:mt-0 break-words">
                Digital Infrastructure
              </span>
            </h1>
            <p className="font-mono text-[11px] xs:text-xs sm:text-sm font-semibold text-gold-400/90 tracking-[0.15em] sm:tracking-[0.2em] uppercase pt-0.5 break-words">
              {STUDIO_INFO.title}
            </p>
          </div>

          {/* Core Biography paragraph */}
          <p className="text-gray-400 text-xs sm:text-base leading-relaxed max-w-2xl font-light">
            {STUDIO_INFO.bio}
          </p>

          {/* Signature Quote */}
          <div className="border-l-2 border-gold-500/40 pl-4 sm:pl-6 py-2 bg-gradient-to-r from-gold-500/5 to-transparent rounded-r-lg">
            <p className="italic text-gray-300 text-xs sm:text-base leading-relaxed font-light">
              "{STUDIO_INFO.signatureQuote}"
            </p>
            <span className="block mt-2 text-[10px] sm:text-[11px] font-mono tracking-widest text-gold-400 uppercase font-semibold">
              — STUDIO ETHOS
            </span>
          </div>

          {/* Quick Metrics / Action */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-full">
            <button
              id="cta-projects"
              onClick={() => setActiveTab('projects')}
              className="w-full sm:w-auto px-5 sm:px-6 py-3 bg-white hover:bg-gold-100 text-black text-xs font-mono font-semibold tracking-wider sm:tracking-widest rounded flex items-center justify-center gap-2 transition-all duration-300 gold-hover-glow cursor-pointer shrink-0"
            >
              EXPLORE INITIATIVES <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
            <button
              id="cta-contact"
              onClick={() => setActiveTab('contact')}
              className="w-full sm:w-auto px-5 sm:px-6 py-3 border border-neutral-800 hover:border-gold-500/50 text-white text-xs font-mono font-medium tracking-wider sm:tracking-widest rounded flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              CONTACT STUDIO
            </button>
          </div>

        </div>

        {/* Right Side: High-End Studio Visual Frame */}
        <div className="lg:col-span-5 flex justify-center w-full min-w-0">
          <div className="relative group w-full max-w-[380px] mx-auto">
            {/* Background luxury gold-glow elements */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-gold-600 via-gold-300 to-amber-700 rounded-2xl opacity-10 blur group-hover:opacity-20 transition duration-1000" />
            
            <div className="relative bg-[#0D0E12] border border-neutral-800 p-4 sm:p-5 rounded-2xl gold-border-glow max-w-full">
              
              {/* Studio Graphic Frame - Normal Container Shape */}
              <div className="overflow-hidden rounded-xl aspect-[3/4] bg-neutral-950 relative border border-neutral-800/80 flex flex-col justify-between p-4 sm:p-5 text-center group">
                
                {/* Photo fitting the normal container */}
                <div className="absolute inset-0 w-full h-full bg-neutral-950 flex items-center justify-center p-4">
                  <img
                    src={STUDIO_INFO.logoUrl}
                    alt="IFY LAB"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                
                {/* Top Status Bar */}
                <div className="relative z-10 w-full flex justify-between items-center text-[10px] font-mono tracking-widest uppercase bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  <span className="font-semibold text-gray-300">EST. STUDIO</span>
                  <span className="flex items-center gap-1.5 text-gold-400 font-semibold">
                    <Sparkles className="w-3 h-3 text-gold-400" /> ACTIVE
                  </span>
                </div>

                {/* Bottom Location & Network Tag */}
                <div className="relative z-10 w-full bg-black/75 backdrop-blur-md border border-neutral-800/80 py-2 px-3 sm:px-4 rounded-lg flex items-center justify-between text-[10px] font-mono">
                  <span className="tracking-widest text-gray-300 uppercase font-medium">Headquarters</span>
                  <span className="font-medium text-white flex items-center gap-1.5 font-sans text-xs">
                    <MapPin className="w-3.5 h-3.5 text-gold-400" />
                    Lagos, NG
                  </span>
                </div>
              </div>

              {/* Studio metadata footer below image */}
              <div className="mt-3 sm:mt-4 pt-3 border-t border-neutral-900/80 flex justify-between items-center px-1 sm:px-2">
                <div>
                  <h4 className="font-display font-semibold text-xs sm:text-sm text-white">IFY LAB</h4>
                  <p className="text-[9px] sm:text-[10px] font-mono text-gold-400">CREATIVE TECHNOLOGY & INNOVATION</p>
                </div>
                <div className="bg-gold-500/10 border border-gold-500/20 text-gold-300 p-1.5 rounded-lg shrink-0">
                  <Award className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Featured Under-Banner Metrics Bar */}
      <div className="mt-14 sm:mt-20 pt-8 sm:pt-10 border-t border-neutral-900/60 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
        <div className="bg-[#0C0D11]/40 border border-neutral-900 p-4 sm:p-6 rounded-xl flex items-start gap-3.5 sm:gap-4 min-w-0">
          <div className="p-2.5 sm:p-3 bg-neutral-950 border border-neutral-800 text-gold-400 rounded-lg shrink-0">
            <Zap className="w-4 sm:w-5 h-4 sm:h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-white text-sm sm:text-base">Intelligent Data Systems</h3>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Consolidating multi-chain analytics, threat detection, and telemetry with advanced intelligent pipelines.
            </p>
          </div>
        </div>
        <div className="bg-[#0C0D11]/40 border border-neutral-900 p-4 sm:p-6 rounded-xl flex items-start gap-3.5 sm:gap-4 min-w-0">
          <div className="p-2.5 sm:p-3 bg-neutral-950 border border-neutral-800 text-gold-400 rounded-lg shrink-0">
            <ShieldCheck className="w-4 sm:w-5 h-4 sm:h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-white text-sm sm:text-base">Resilient Digital Products</h3>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Engineering high-performance web systems and user-centric interfaces built for sustainable engagement.
            </p>
          </div>
        </div>
        <div className="bg-[#0C0D11]/40 border border-neutral-900 p-4 sm:p-6 rounded-xl flex items-start gap-3.5 sm:gap-4 min-w-0">
          <div className="p-2.5 sm:p-3 bg-neutral-950 border border-neutral-800 text-gold-400 rounded-lg shrink-0">
            <Clock className="w-4 sm:w-5 h-4 sm:h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-white text-sm sm:text-base">Global Innovation</h3>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Sub-Saharan Africa's premier technology core bridging decentralized systems with raw strategic execution.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
