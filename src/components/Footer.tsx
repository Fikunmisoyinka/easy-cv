import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4 gradient-text">Easy CV</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              AI-powered CV builder designed for professionals entering the business sector.
              Create precise, well-informed resumes that get you noticed.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-neutral-500">Quick Links</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link to="/create" className="hover:text-white transition-colors">Create CV</Link></li>
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#signup" className="hover:text-white transition-colors">Sign up</a></li>
            </ul>
          </div>

          <div id="ceo">
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-neutral-500">About the CEO</h4>
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-600/20 border border-white/10 flex items-center justify-center text-2xl shrink-0">
                👤
              </div>
              <div>
                <p className="font-semibold text-white">Founder & CEO</p>
                <p className="text-neutral-400 text-sm mt-2 leading-relaxed">
                  Built Easy CV with a mission to help ambitious professionals present themselves
                  with confidence. Every feature is designed to turn your experience into a
                  compelling business-ready CV — fast, precise, and professional.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
          <p>&copy; {new Date().getFullYear()} Easy CV. All rights reserved.</p>
          <p>Built for professionals who put themselves out there.</p>
        </div>
      </div>
    </footer>
  )
}
