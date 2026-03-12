import Image from "next/image";

const projects = [
  {
    title: "DeFi Dashboard",
    description:
      "A comprehensive decentralized finance dashboard that allows users to track their crypto portfolio, swap tokens, and interact with various DeFi protocols in real-time.",
    tech: ["React", "Web3.js", "Ethers.js", "TailwindCSS"],
    delay: "animate-card-1",
  },
  {
    title: "NFT Marketplace",
    description:
      "A full-featured NFT marketplace built on Ethereum where users can mint, buy, sell, and trade digital collectibles with seamless wallet integration.",
    tech: ["React", "Solidity", "IPFS", "MetaMask"],
    delay: "animate-card-2",
  },
  {
    title: "Task Management App",
    description:
      "A modern, responsive task management application with drag-and-drop functionality, real-time updates, and beautiful animations for enhanced productivity.",
    tech: ["React", "JavaScript", "CSS3", "Firebase"],
    delay: "animate-card-3",
  },
];

const LiveIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 3.5C5.5 3.5 2 7 2 10s3.5 6.5 8 6.5 8-3 8-6.5-3.5-6.5-8-6.5z" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
    <path d="M10 0C4.475 0 0 4.475 0 10c0 4.425 2.8625 8.1625 6.8375 9.4875.5.0875.6875-.2125.6875-.475 0-.2375-.0125-1.025-.0125-1.8625-2.5125.4625-3.1625-.6125-3.3625-1.175-.1125-.2875-.6-1.175-1.025-1.4125-.35-.1875-.85-.65-.0125-.6625.7875-.0125 1.35.725 1.5375 1.025.9 1.5125 2.3375 1.0875 2.9125.825.0875-.65.35-1.0875.6375-1.3375-2.225-.25-4.55-1.1125-4.55-4.9375 0-1.0875.3875-1.9875 1.025-2.6875-.1-.25-.45-1.275.1-2.65 0 0 .8375-.2625 2.75 1.025.8-.225 1.65-.3375 2.5-.3375s1.7.1125 2.5.3375c1.9125-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.6375.7 1.025 1.5875 1.025 2.6875 0 3.8375-2.3375 4.6875-4.5625 4.9375.3625.3125.675.9125.675 1.85 0 1.3375-.0125 2.4125-.0125 2.75 0 .2625.1875.575.6875.475A10.017 10.017 0 0020 10c0-5.525-4.475-10-10-10z"/>
  </svg>
);

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 relative z-[1] bg-gradient-to-b from-transparent via-[rgba(255,184,0,0.02)] to-transparent"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="section-label">My Work</span>
          <h2 className="font-orbitron text-5xl font-bold text-white mt-3">Featured Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className={`${project.delay} bg-[rgba(17,17,17,0.8)] border border-[rgba(0,212,255,0.2)] rounded-xl overflow-hidden backdrop-blur-[10px] hover:-translate-y-[10px] hover:border-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300 group`}
            >
              {/* Image Wrapper */}
              <div className="relative w-full h-[250px] overflow-hidden bg-[#171717]">
                <Image
                  src="/img.png"
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 group-hover:brightness-70 transition-all duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="flex items-center gap-2 px-6 py-3 bg-[#00d4ff] text-black rounded-lg font-semibold text-sm hover:bg-[#0096ff] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
                      aria-label="View Live Demo"
                    >
                      <LiveIcon />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-2 px-6 py-3 bg-[#00d4ff] text-black rounded-lg font-semibold text-sm hover:bg-[#0096ff] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
                      aria-label="View GitHub Repository"
                    >
                      <GitHubIcon />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                <p className="text-[#a3a3a3] leading-relaxed mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] rounded-md text-[#00d4ff] text-[0.8125rem] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
