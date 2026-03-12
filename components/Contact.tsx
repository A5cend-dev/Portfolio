"use client";
import { useState, FormEvent } from "react";

const SocialLink = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener"
    aria-label={label}
    className="w-[45px] h-[45px] bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] rounded-lg flex items-center justify-center text-[#00d4ff] hover:bg-[rgba(0,212,255,0.2)] hover:border-[#00d4ff] hover:-translate-y-[3px] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
  >
    {children}
  </a>
);

export default function Contact() {
  const [formMsg, setFormMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormMsg({ type: "success", text: "Message sent successfully! I'll get back to you soon." });
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setFormMsg(null), 5000);
  };

  return (
    <section
      id="contact"
      className="py-24 relative z-[1] bg-gradient-to-b from-transparent via-[rgba(0,212,255,0.03)] to-transparent"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="section-label">Get In Touch</span>
          <h2 className="font-orbitron text-5xl font-bold text-white mt-3">Contact Me</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-16">
          {/* Info */}
          <div className="animate-fade-in-left">
            <h3 className="text-3xl font-bold text-white mb-4">Let&apos;s work together</h3>
            <p className="text-[#a3a3a3] leading-[1.7] mb-10">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
            </p>

            <div className="flex flex-col gap-6 mb-10">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-[45px] h-[45px] bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] rounded-lg flex items-center justify-center text-[#00d4ff] flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M3 8L10.89 13.26C11.54 13.67 12.46 13.67 13.11 13.26L21 8M5 19H19C20.1 19 21 18.1 21 17V7C21 5.9 20.1 5 19 5H5C3.9 5 3 5.9 3 7V17C3 18.1 3.9 19 5 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#737373] mb-1">Email</div>
                  <a href="mailto:godwinabiri@example.com" className="text-[#e5e5e5] hover:text-[#00d4ff] transition-colors duration-300">
                    godwinabiri@example.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-[45px] h-[45px] bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] rounded-lg flex items-center justify-center text-[#00d4ff] flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#737373] mb-1">Phone</div>
                  <a href="tel:07044241357" className="text-[#e5e5e5] hover:text-[#00d4ff] transition-colors duration-300">
                    +234 704 424 1357
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-[45px] h-[45px] bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] rounded-lg flex items-center justify-center text-[#00d4ff] flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 21C16.4183 21 20 17.4183 20 13C20 8.58172 16.4183 5 12 5C7.58172 5 4 8.58172 4 13C4 17.4183 7.58172 21 12 21Z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 8V13L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-[#737373] mb-1">Location</div>
                  <span className="text-[#e5e5e5]">Lagos, Nigeria</span>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              <SocialLink href="https://github.com/A5cend-dev" label="GitHub">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </SocialLink>
              <SocialLink href="https://www.linkedin.com/in/godwin-abiri-15123b383/" label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </SocialLink>
              <SocialLink href="https://x.com/godwin76G" label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </SocialLink>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="animate-fade-in-right bg-[rgba(17,17,17,0.6)] border border-[rgba(0,212,255,0.2)] rounded-xl p-10 backdrop-blur-[10px]"
          >
            <div className="mb-6">
              <label htmlFor="name" className="block text-[#d4d4d4] font-medium mb-2">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                required
                className="w-full px-4 py-4 bg-black/50 border border-[rgba(0,212,255,0.3)] rounded-lg text-white font-['Outfit'] text-base focus:outline-none focus:border-[#00d4ff] focus:shadow-[0_0_0_3px_rgba(0,212,255,0.1)] transition-all duration-300"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="email" className="block text-[#d4d4d4] font-medium mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your.email@example.com"
                required
                className="w-full px-4 py-4 bg-black/50 border border-[rgba(0,212,255,0.3)] rounded-lg text-white font-['Outfit'] text-base focus:outline-none focus:border-[#00d4ff] focus:shadow-[0_0_0_3px_rgba(0,212,255,0.1)] transition-all duration-300"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-[#d4d4d4] font-medium mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                required
                className="w-full px-4 py-4 bg-black/50 border border-[rgba(0,212,255,0.3)] rounded-lg text-white font-['Outfit'] text-base focus:outline-none focus:border-[#00d4ff] focus:shadow-[0_0_0_3px_rgba(0,212,255,0.1)] transition-all duration-300 resize-y min-h-[120px]"
              />
            </div>
            <button
              type="submit"
              className="btn-ripple w-full flex items-center justify-center gap-2 px-8 py-4 mt-4 rounded-lg font-semibold text-base text-black bg-gradient-to-br from-[#00d4ff] to-[#0096ff] shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300"
            >
              <span>Send Message</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M18 2L9 11M18 2L12 18L9 11M18 2L2 8L9 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {formMsg && (
              <div className={`form-message ${formMsg.type}`}>{formMsg.text}</div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
