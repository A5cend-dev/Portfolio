const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", pct: 95 },
      { name: "CSS3 / SASS", pct: 92 },
      { name: "JavaScript (ES6+)", pct: 90 },
      { name: "React", pct: 88 },
    ],
    delay: "animate-card-1",
  },
  {
    title: "Web3 & Blockchain",
    skills: [
      { name: "Web3.js", pct: 85 },
      { name: "Ethers.js", pct: 82 },
      { name: "Smart Contracts", pct: 78 },
      { name: "Solidity", pct: 75 },
    ],
    delay: "animate-card-2",
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git & GitHub", pct: 90 },
      { name: "Responsive Design", pct: 94 },
      { name: "REST APIs", pct: 86 },
      { name: "Performance Optimization", pct: 83 },
    ],
    delay: "animate-card-3",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 relative z-[1] bg-gradient-to-b from-transparent via-[rgba(0,212,255,0.03)] to-transparent"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="section-label">My Expertise</span>
          <h2 className="font-orbitron text-5xl font-bold text-white mt-3">Technical Skills</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className={`${cat.delay} bg-[rgba(17,17,17,0.6)] border border-[rgba(0,212,255,0.2)] rounded-xl p-8 backdrop-blur-[10px] hover:border-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:-translate-y-[5px] transition-all duration-300`}
            >
              <h3 className="font-orbitron text-xl font-semibold text-[#00d4ff] uppercase tracking-wide mb-6">
                {cat.title}
              </h3>
              <div className="space-y-6">
                {cat.skills.map((skill, i) => (
                  <div key={skill.name} className={i === cat.skills.length - 1 ? "" : "mb-0"}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-[#e5e5e5]">{skill.name}</span>
                      <span className="font-semibold text-[#00d4ff] font-orbitron">{skill.pct}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden relative">
                      <div
                        className="skill-progress"
                        style={{ width: `${skill.pct}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
