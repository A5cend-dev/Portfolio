import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative px-8 pt-32 pb-16"
    >
      <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-[1]">
        {/* Content */}
        <div className="animate-fade-in-up-1">
          {/* Available badge */}
          <div className="animate-slide-in-left-1 inline-flex items-center gap-2 px-4 py-2 bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] rounded-full text-sm text-[#00d4ff] mb-8">
            <span className="w-2 h-2 bg-[#00d4ff] rounded-full animate-pulse-dot"></span>
            <span>Available for Freelance</span>
          </div>

          <h1 className="text-5xl font-bold leading-tight">
            <span className="animate-slide-in-left-2 block text-2xl text-[#a3a3a3] font-normal mb-2">
              Hi, I&apos;m
            </span>
            <span className="animate-slide-in-left-3 name-gradient font-orbitron font-black text-6xl md:text-7xl leading-[1.2] block">
              Godwin Abiri
            </span>
          </h1>

          <h2 className="animate-slide-in-left-4 text-[1.75rem] text-[#d4d4d4] mt-4 mb-6 font-medium">
            <span>Frontend Developer</span>
            <span className="text-[#00d4ff] mx-3">|</span>
            <span>Web3 Enthusiast</span>
            <span className="text-[#00d4ff] mx-3">|</span>
            <span>A5cend.Dev</span>
          </h2>

          <p className="animate-slide-in-left-5 text-lg text-[#a3a3a3] mb-10 max-w-[500px]">
            Building clean, responsive web apps and decentralized applications.
          </p>

          {/* Buttons */}
          <div className="animate-slide-in-left-6 flex flex-col sm:flex-row gap-6 mb-10">
            <a
              href="#projects"
              className="btn-ripple inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-base text-black bg-gradient-to-br from-[#00d4ff] to-[#0096ff] shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300"
            >
              <span>View Projects</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L10 4M16 10L10 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </a>
            <a
              href="#contact"
              className="btn-ripple inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-base text-[#00d4ff] bg-transparent border-2 border-[#00d4ff] hover:bg-[rgba(0,212,255,0.1)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Icons */}
          <div className="animate-slide-in-left-7 flex gap-4">
            <a
              href="https://github.com/A5cend-dev"
              target="_blank"
              rel="noopener"
              aria-label="GitHub"
              className="w-[45px] h-[45px] flex items-center justify-center bg-[rgba(0,212,255,0.05)] border border-[rgba(0,212,255,0.2)] rounded-lg text-[#00d4ff] hover:bg-[rgba(0,212,255,0.15)] hover:border-[#00d4ff] hover:-translate-y-[3px] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/godwin-abiri-15123b383/"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
              className="w-[45px] h-[45px] flex items-center justify-center bg-[rgba(0,212,255,0.05)] border border-[rgba(0,212,255,0.2)] rounded-lg text-[#00d4ff] hover:bg-[rgba(0,212,255,0.15)] hover:border-[#00d4ff] hover:-translate-y-[3px] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://x.com/godwin76G"
              target="_blank"
              rel="noopener"
              aria-label="Twitter"
              className="w-[45px] h-[45px] flex items-center justify-center bg-[rgba(0,212,255,0.05)] border border-[rgba(0,212,255,0.2)] rounded-lg text-[#00d4ff] hover:bg-[rgba(0,212,255,0.15)] hover:border-[#00d4ff] hover:-translate-y-[3px] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="flex justify-center items-center animate-fade-in-right-delayed order-first lg:order-last">
          <div className="relative w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] lg:w-[450px] lg:h-[450px]">
            <div className="profile-glow"></div>
            <div className="profile-frame">
              <Image
                src="/Ascend.Dev.png"
                alt="Ascend.Dev - Frontend Developer"
                fill
                className="object-cover brightness-90 contrast-110"
                priority
              />
            </div>
            <div className="animate-float-tech-1 absolute top-[10%] right-[-10%] hidden sm:block px-4 py-2 bg-black/80 border border-[#00d4ff] rounded-lg text-[#00d4ff] text-sm font-semibold shadow-[0_0_20px_rgba(0,212,255,0.3)]">
              React
            </div>
            <div className="animate-float-tech-2 absolute bottom-[20%] left-[-10%] hidden sm:block px-4 py-2 bg-black/80 border border-[#00d4ff] rounded-lg text-[#00d4ff] text-sm font-semibold shadow-[0_0_20px_rgba(0,212,255,0.3)]">
              Web3
            </div>
            <div className="animate-float-tech-3 absolute top-[50%] right-[-15%] hidden sm:block px-4 py-2 bg-black/80 border border-[#00d4ff] rounded-lg text-[#00d4ff] text-sm font-semibold shadow-[0_0_20px_rgba(0,212,255,0.3)]">
              JS
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="animate-fade-in-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#737373] text-sm">
        <span>Scroll Down</span>
        <div className="w-[2px] h-10 bg-gradient-to-b from-[#00d4ff] to-transparent animate-scroll-down"></div>
      </div>
    </section>
  );
}
