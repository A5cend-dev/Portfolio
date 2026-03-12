const services = [
  {
    title: "Web Development",
    description:
      "Building modern, responsive websites and web applications using cutting-edge technologies and best practices. From landing pages to complex web platforms.",
    features: [
      "Custom Website Development",
      "Single Page Applications (SPAs)",
      "Progressive Web Apps (PWAs)",
      "API Integration",
    ],
    featured: false,
    delay: "animate-card-1",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="10" width="36" height="28" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M6 16H42" stroke="currentColor" strokeWidth="2"/>
        <circle cx="12" cy="13" r="1" fill="currentColor"/>
        <circle cx="16" cy="13" r="1" fill="currentColor"/>
        <circle cx="20" cy="13" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    title: "Responsive Design",
    description:
      "Creating pixel-perfect, mobile-first designs that work flawlessly across all devices and screen sizes. Beautiful interfaces that users love to interact with.",
    features: [
      "Mobile-First Approach",
      "Cross-Browser Compatibility",
      "UI/UX Best Practices",
      "Performance Optimization",
    ],
    featured: true,
    delay: "animate-card-2",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="8" y="8" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
        <rect x="26" y="8" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
        <rect x="8" y="26" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
        <rect x="26" y="26" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    title: "dApp Development",
    description:
      "Developing decentralized applications with blockchain integration, smart contract interaction, and Web3 wallet connectivity for the future of the internet.",
    features: [
      "Smart Contract Integration",
      "Wallet Connectivity (MetaMask, etc.)",
      "NFT Marketplaces",
      "DeFi Applications",
    ],
    featured: false,
    delay: "animate-card-3",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M24 6L8 14V22C8 31 14.8 39.2 24 42C33.2 39.2 40 31 40 22V14L24 6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M24 24L18 18M24 24L30 30M24 24L30 18M24 24L18 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 relative z-[1] bg-gradient-to-b from-transparent via-[rgba(255,184,0,0.03)] to-transparent"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="section-label">What I Offer</span>
          <h2 className="font-orbitron text-5xl font-bold text-white mt-3">Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {services.map((svc) => (
            <div
              key={svc.title}
              className={`${svc.delay} relative bg-[rgba(17,17,17,0.6)] rounded-xl p-10 backdrop-blur-[10px] transition-all duration-300 group ${
                svc.featured
                  ? "border border-[#ffb800] hover:shadow-[0_0_20px_rgba(255,184,0,0.3)] hover:-translate-y-[10px]"
                  : "border border-[rgba(0,212,255,0.2)] hover:border-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:-translate-y-[10px]"
              }`}
            >
              {svc.featured && (
                <div className="absolute -top-3 right-5 bg-gradient-to-br from-[#ffb800] to-[#ff9500] text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-[0_0_20px_rgba(255,184,0,0.3)]">
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-[70px] h-[70px] flex items-center justify-center rounded-lg mb-6 border-2 transition-all duration-300 group-hover:[transform:rotateY(360deg)] ${
                  svc.featured
                    ? "bg-[rgba(255,184,0,0.1)] border-[#ffb800] text-[#ffb800]"
                    : "bg-[rgba(0,212,255,0.1)] border-[#00d4ff] text-[#00d4ff]"
                }`}
              >
                {svc.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{svc.title}</h3>
              <p className="text-[#a3a3a3] leading-[1.7] mb-6">{svc.description}</p>

              <ul className={`service-features ${svc.featured ? "service-featured" : ""}`}>
                {svc.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
