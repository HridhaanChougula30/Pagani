"use client";
import { useEffect } from "react";
import { useMotionValue, animate } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ZondaScrollCanvas } from "@/components/ZondaScrollCanvas";
import { ZondaExperience } from "@/components/ZondaExperience";
import { SpecsGrid } from "@/components/SpecsGrid";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";

export default function Home() {
  const progress = useMotionValue(0);

  useEffect(() => {
    const controls = animate(progress, 1, {
      duration: 16,
      ease: "linear",
      repeat: Infinity
    });

    return () => controls.stop();
  }, [progress]);

  return (
    <main className="bg-pagani-black min-h-screen text-white">
      <Navbar />
      
      {/* Full screen fixed sequence area */}
      <section className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-black to-pagani-black">
        <ZondaScrollCanvas progress={progress} totalFrames={240} imageFolderPath="/images/zonda-sequence" />
        <ZondaExperience progress={progress} />
      </section>
        {/* REST OF SITE */}
      <div className="relative z-20 bg-pagani-black">
         <SpecsGrid />
         <Features />
         <Footer />
      </div>
    </main>
  );
}
