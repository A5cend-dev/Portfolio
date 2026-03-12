"use client";
import { useState, useEffect } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollTop}
      aria-label="Scroll to top"
      className={`scroll-top fixed bottom-8 right-8 w-[50px] h-[50px] bg-gradient-to-br from-[#00d4ff] to-[#0096ff] border-none rounded-lg text-black flex items-center justify-center shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:-translate-y-[5px] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300 z-[999] cursor-pointer ${
        visible ? "visible" : ""
      }`}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 19V5M12 5L5 12M12 5L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}
