import { Building2, Sparkles, Github, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const quickLinks = [
    { label: 'Home', action: () => onNavigate('home') },
    { label: 'Features', action: () => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'How It Works', action: () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'About', action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Contact', action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-green-700 shadow-md">
                <Building2 size={18} className="text-white" />
                <Sparkles size={10} className="text-yellow-300 absolute -top-1 -right-1" />
              </div>
              <span className="font-bold text-lg text-white">Yojana</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Helping every citizen discover government benefits through Artificial Intelligence.
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[Github, Linkedin, Mail].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-green-600 transition-colors duration-200"
                >
                  <Icon size={16} className="text-gray-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={link.action}
                    className="text-sm text-gray-400 hover:text-green-400 transition-colors duration-150"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">About</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Yojana is a frontend-only demo project built for the AI Hackathon. It showcases how AI can simplify access to government welfare schemes for every citizen.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">© 2026 Yojana</p>
          <p className="text-xs text-gray-500">Built for AI Hackathon.</p>
        </div>
      </div>
    </footer>
  );
}
