"use client";
import { useEffect, useState } from "react";
import { clsx } from "clsx";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={clsx(
        "fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 transition-all duration-300",
        scrolled ? "bg-[rgba(26,26,26,0.8)] backdrop-blur-md border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="text-2xl font-orbitron font-bold uppercase tracking-widest text-white">
        Pagani
      </div>
      <a 
        href="https://www.pagani.com/zonda-r/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="px-6 py-2 border border-pagani-gold text-pagani-gold hover:bg-pagani-gold hover:text-black transition-colors font-orbitron tracking-wider text-sm uppercase"
      >
        Inquire
      </a>
    </nav>
  );
}
