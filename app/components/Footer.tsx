import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">
              SHADOWCRAFT FILMS
            </h3>
            <p className="text-white/60 leading-relaxed max-w-md">
              Crafting cinematic excellence since 2010. Every frame tells a story,
              every story becomes a legacy.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white/40 text-xs tracking-[0.3em] uppercase mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Work', 'Trusted', 'Team', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-white hover:text-white/60 transition-colors duration-300 text-lg"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white/40 text-xs tracking-[0.3em] uppercase mb-6">
              Connect
            </h4>
            <div className="flex flex-wrap gap-3">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="group p-3 border border-white/20 hover:border-white hover:bg-white transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-white group-hover:text-black transition-colors duration-300" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-white/10 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Shadowcraft Films. All rights reserved.
          </p>

          <div className="flex gap-8">
            <a
              href="#"
              className="text-white/40 hover:text-white text-sm transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/40 hover:text-white text-sm transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>

        {/* Final Statement */}
        <div className="mt-12 text-center">
          <p className="text-white/20 text-xs tracking-[0.5em] uppercase">
            Cinema is Forever
          </p>
        </div>
      </div>
    </footer>
  );
}