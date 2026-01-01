"use client"

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce with inventory management",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "AI Chat Application",
    description: "Real-time chat with AI integration",
    tags: ["Next.js", "TypeScript", "OpenAI"],
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    description: "Interactive data visualization",
    tags: ["React", "D3.js", "PostgreSQL"],
  },
]

export default function ProjectsSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white">
      <style>{`
        /* Clear transform and transition animations */
        @keyframes cardSlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes tagPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .project-card {
          animation: cardSlideIn 0.6s ease-out backwards;
          transition: transform 0.4s ease, box-shadow 0.4s ease, background-color 0.4s ease;
        }
        .project-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 15px 40px rgba(59, 130, 246, 0.15);
        }
        .tag {
          transition: all 0.3s ease;
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
        }
        .tag:hover {
          transform: scale(1.1);
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2));
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <p className="text-center text-slate-600 mb-16">Showcasing my best work</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="project-card bg-white border border-slate-200 rounded-xl p-6"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="h-28 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg mb-4"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
              <p className="text-slate-600 mb-4 text-sm">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tag}
                    className="tag px-3 py-1 text-blue-600 text-xs rounded-full border border-blue-200 font-medium"
                    style={{ animationDelay: `${index * 0.15 + tagIndex * 0.05}s` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
