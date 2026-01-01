"use client"

import type React from "react"

const skills = [
  { name: "React", level: 95 },
  { name: "Next.js", level: 90 },
  { name: "TypeScript", level: 88 },
  { name: "Tailwind CSS", level: 92 },
  { name: "Node.js", level: 85 },
]

const technologies = [
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Git",
  "Docker",
]

export default function SkillsSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-purple-50">
      <style>{`
        /* Visible animations for skill bars and badges */
        @keyframes fillWidth {
          from { width: 0; }
          to { width: var(--width); }
        }
        @keyframes badgeFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        
        .skill-bar {
          animation: fillWidth 1.2s ease-out forwards;
          background: linear-gradient(90deg, rgb(59, 130, 246), rgb(147, 51, 234));
        }
        .tech-badge {
          animation: badgeFloat 2s ease-in-out infinite backwards;
          transition: all 0.3s ease;
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(147, 51, 234, 0.05));
        }
        .tech-badge:hover {
          transform: translateY(-6px) scale(1.1);
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(147, 51, 234, 0.15));
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.15);
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Skills
        </h2>
        <p className="text-center text-slate-600 mb-16">Technologies I specialize in</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {skills.map((skill, index) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-2">
                <span className="text-slate-900 font-semibold">{skill.name}</span>
                <span className="text-blue-600 font-medium">{skill.level}%</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="skill-bar h-full rounded-full"
                  style={
                    {
                      "--width": `${skill.level}%`,
                      animationDelay: `${index * 0.15}s`,
                    } as React.CSSProperties
                  }
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Technologies I Use</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => (
              <div
                key={tech}
                className="tech-badge px-4 py-2 border border-blue-200 text-blue-600 rounded-full font-medium text-sm"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
