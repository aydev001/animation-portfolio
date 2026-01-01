"use client"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20">
      <style>{`
        /* Clean, simple animations for hero section */
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes softBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        
        .title-anim { animation: slideDown 0.8s ease-out; }
        .subtitle-anim { animation: slideUp 0.8s ease-out 0.2s backwards; }
        .button-anim { animation: slideUp 0.8s ease-out 0.4s backwards; }
        .bounce-icon { animation: softBounce 2s ease-in-out infinite; }
      `}</style>

      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>

      <div className="relative z-10 text-center max-w-3xl">
        <h1 className="title-anim text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          Alex Dev
        </h1>
        <p className="subtitle-anim text-2xl font-semibold text-blue-600 mb-6">Full Stack Developer</p>
        <p className="subtitle-anim text-lg text-slate-600 mb-10">Creating beautiful, interactive web experiences</p>

        <button className="button-anim px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-300/50 hover:scale-105 active:scale-95">
          Explore My Work
        </button>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="bounce-icon text-blue-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
