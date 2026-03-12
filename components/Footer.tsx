export default function Footer() {
  return (
    <footer className="bg-[rgba(10,10,10,0.8)] border-t border-[rgba(0,212,255,0.2)] pt-12 pb-6 backdrop-blur-[10px] relative z-[1]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 mb-8">
          {/* Brand */}
          <div className="animate-fade-in-up">
            <div className="font-orbitron text-[1.75rem] font-bold flex items-center gap-1 mb-4">
              <span className="text-[#00d4ff] drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]">&lt;</span>
              <span className="text-white">A5cend.Dev</span>
              <span className="text-[#00d4ff] drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]">/&gt;</span>
            </div>
            <p className="text-[#a3a3a3] leading-relaxed max-w-[300px]">
              Elevating code to the cosmos.
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-card-1">
            <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["home", "about", "projects", "skills"].map((item) => (
                <li key={item}>
                  <a href={`#${item}`} className="footer-link capitalize">
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="animate-card-2">
            <h4 className="text-white font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              {["Web Development", "Responsive Design", "dApp Development"].map((svc) => (
                <li key={svc}>
                  <a href="#services" className="footer-link">{svc}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Let's Ascend */}
          <div className="animate-card-3">
            <h4 className="text-white font-semibold text-lg mb-4">Let&apos;s Ascend</h4>
            <ul className="space-y-3">
              <li><a href="https://github.com/A5cend-dev" target="_blank" rel="noopener" className="footer-link">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/godwin-abiri-15123b383/" target="_blank" rel="noopener" className="footer-link">LinkedIn</a></li>
              <li><a href="https://x.com/godwin76G" target="_blank" rel="noopener" className="footer-link">Twitter</a></li>
            </ul>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-[rgba(0,212,255,0.1)] text-[#737373] text-sm">
          <p className="mb-2">&copy; 2026 A5cend.Dev. All rights reserved.</p>
          <p>
            Designed &amp; Built with{" "}
            <span className="animate-heartbeat inline-block text-[#ffb800]">💙</span>{" "}
            by Godwin Abiri
          </p>
        </div>
      </div>
    </footer>
  );
}
