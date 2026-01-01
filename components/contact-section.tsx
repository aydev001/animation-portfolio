"use client"

export default function ContactSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-purple-50 to-white">
      <style>{`
        /* Input focus and button animations */
        @keyframes formSlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes labelSlideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .form-container {
          animation: formSlideIn 0.8s ease-out;
        }
        .form-label {
          animation: labelSlideIn 0.6s ease-out backwards;
          transition: color 0.3s ease;
        }
        .form-input {
          transition: all 0.4s ease;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(239, 246, 255, 0.8));
          border: 2px solid rgba(59, 130, 246, 0.2);
        }
        .form-input:focus {
          outline: none;
          border-color: rgb(59, 130, 246);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
          transform: translateY(-2px);
          background: white;
        }
        .submit-btn {
          transition: all 0.4s ease;
          background: linear-gradient(135deg, rgb(59, 130, 246), rgb(147, 51, 234));
        }
        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(59, 130, 246, 0.3);
        }
        .submit-btn:active {
          transform: translateY(-1px);
        }
        .social-link {
          transition: all 0.4s ease;
          animation: labelSlideIn 0.6s ease-out backwards;
        }
        .social-link:hover {
          transform: translateY(-6px);
          color: rgb(59, 130, 246);
        }
      `}</style>

      <div className="max-w-2xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <p className="text-center text-slate-600 mb-12">Have a project? Let's collaborate!</p>

        <form className="form-container bg-white border-2 border-slate-200 rounded-xl p-8 space-y-6">
          <div>
            <label className="form-label block text-slate-900 font-semibold mb-2">Full Name</label>
            <input type="text" placeholder="Your name" className="form-input w-full px-4 py-3 rounded-lg" />
          </div>

          <div>
            <label className="form-label block text-slate-900 font-semibold mb-2">Email</label>
            <input type="email" placeholder="your@email.com" className="form-input w-full px-4 py-3 rounded-lg" />
          </div>

          <div>
            <label className="form-label block text-slate-900 font-semibold mb-2">Message</label>
            <textarea
              placeholder="Tell me about your project..."
              rows={5}
              className="form-input w-full px-4 py-3 rounded-lg resize-none"
            ></textarea>
          </div>

          <button type="submit" className="submit-btn w-full py-3 text-white font-bold rounded-lg">
            Send Message
          </button>
        </form>

        <div className="flex justify-center gap-8 mt-12">
          {["GitHub", "LinkedIn", "Twitter"].map((social, index) => (
            <a
              key={social}
              href="#"
              className="social-link text-slate-600 hover:text-blue-600 font-medium"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
