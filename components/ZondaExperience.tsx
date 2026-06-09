"use client";
import { motion, useTransform, MotionValue } from "framer-motion";
import { zondaData } from "@/data/carData";

interface Props {
  progress: MotionValue<number>;
}

export function ZondaExperience({ progress }: Props) {
  const heroOpacity = useTransform(progress, [0, 0.25, 0.33], [1, 1, 0]);
  const designOpacity = useTransform(progress, [0.25, 0.33, 0.55, 0.66], [0, 1, 1, 0]);
  const engineOpacity = useTransform(progress, [0.55, 0.66, 0.9, 1], [0, 1, 1, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
      
      {/* Hero */}
      <motion.div style={{ opacity: heroOpacity }} className="absolute flex flex-col items-center top-1/4">
        <h1 className="text-5xl md:text-7xl font-orbitron font-bold uppercase tracking-widest text-[#FFF] mb-4 text-center">
          {zondaData.hero.title}
        </h1>
        <div className="text-2xl font-rajdhani text-pagani-gold mb-8">{zondaData.hero.price}</div>
        <a 
          href="https://www.pagani.com/zonda-r/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-8 py-3 border border-pagani-gold text-pagani-gold text-xl font-orbitron tracking-widest uppercase bg-black/20 backdrop-blur-sm pointer-events-auto cursor-pointer hover:bg-pagani-gold hover:text-black transition-colors"
        >
          {zondaData.hero.cta}
        </a>
      </motion.div>

      {/* Design */}
      <motion.div style={{ opacity: designOpacity }} className="absolute left-[10%] md:left-[15%] top-1/2 -translate-y-1/2">
        <h2 className="text-3xl md:text-5xl font-orbitron text-white uppercase tracking-wider mb-3">
          {zondaData.design.title}
        </h2>
        <div className="w-16 h-1 bg-pagani-gold mb-4"></div>
        <p className="text-lg md:text-xl font-rajdhani text-gray-300 tracking-wide max-w-xs leading-relaxed">
          {zondaData.design.description}
        </p>
      </motion.div>

      {/* Engine */}
      <motion.div style={{ opacity: engineOpacity }} className="absolute right-[10%] md:right-[15%] top-1/2 -translate-y-1/2 text-right">
        <h2 className="text-3xl md:text-5xl font-orbitron text-white uppercase tracking-wider mb-3">
          {zondaData.engine.title}
        </h2>
        <div className="w-16 h-1 bg-pagani-gold ml-auto mb-4"></div>
        <div className="text-lg md:text-xl font-rajdhani text-gray-300 tracking-wide flex flex-col gap-3">
          {zondaData.engine.specs.map(spec => (
            <div key={spec.label} className="flex justify-end gap-6 border-b border-white/10 pb-2">
              <span className="opacity-60 uppercase">{spec.label}</span>
              <span className="text-pagani-gold font-bold">{spec.value}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
