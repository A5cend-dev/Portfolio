import Image from "next/image";

export default function About() {
  const skills = ["HTML5", "CSS3", "JavaScript", "React", "Git", "Web3.js", "Ethers.js", "Solidity"];

  return (
    <section
      id="about"
      className="py-24 relative z-[1] bg-gradient-to-b from-transparent via-[rgba(0,212,255,0.02)] to-transparent"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="section-label">Get To Know</span>
          <h2 className="font-orbitron text-5xl font-bold text-white mt-3">About Me</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="animate-fade-in-left">
            <div className="relative w-full max-w-[500px] aspect-square rounded-xl overflow-hidden border-2 border-[#00d4ff] shadow-[0_0_20px_rgba(0,212,255,0.3)] group">
              <Image
                src="/Ascend.Dev.png"
                alt="About Godwin Abiri"
                fill
                className="object-cover brightness-85 contrast-110 group-hover:scale-105 group-hover:brightness-100 group-hover:contrast-120 transition-all duration-500"
              />
              {/* Stat 1 */}
              <div className="absolute -top-5 -right-5 bg-black/90 border border-[#00d4ff] rounded-lg p-6 text-center shadow-[0_0_20px_rgba(0,212,255,0.3)] backdrop-blur-[10px]">
                <div className="stat-gradient font-orbitron text-4xl font-bold">20+</div>
                <div className="text-sm text-[#a3a3a3] mt-1">Projects</div>
              </div>
              {/* Stat 2 */}
              <div className="absolute -bottom-5 -left-5 bg-black/90 border border-[#ffb800] rounded-lg p-6 text-center shadow-[0_0_20px_rgba(255,184,0,0.3)] backdrop-blur-[10px]">
                <div className="stat-gradient font-orbitron text-4xl font-bold">2+</div>
                <div className="text-sm text-[#a3a3a3] mt-1">Years</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="animate-fade-in-right">
            <p className="text-[1.0625rem] leading-[1.8] text-[#d4d4d4] mb-6">
              I&apos;m a passionate <strong className="text-[#00d4ff] font-semibold">Frontend Developer</strong> with a deep fascination for{" "}
              <strong className="text-[#00d4ff] font-semibold">Web3 technologies</strong> and decentralized applications. With over 3 years of experience, I specialize in crafting beautiful, performant, and user-centric web experiences.
            </p>
            <p className="text-[1.0625rem] leading-[1.8] text-[#d4d4d4] mb-6">
              My journey in web development has led me to master modern frameworks like{" "}
              <strong className="text-[#00d4ff] font-semibold">React</strong>, while staying at the forefront of blockchain integration and smart contract interaction. I believe in writing clean, maintainable code that not only looks great but performs exceptionally.
            </p>
            <p className="text-[1.0625rem] leading-[1.8] text-[#d4d4d4] mb-6">
              When I&apos;m not coding, you&apos;ll find me exploring the latest Web3 protocols, contributing to open-source projects, or sharing knowledge with the developer community.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="px-4 py-2 bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] rounded-lg text-[#00d4ff] text-sm font-medium hover:bg-[rgba(0,212,255,0.2)] hover:border-[#00d4ff] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300 cursor-default"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
