
import { ArrowUpRight, Dumbbell } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <a href="#home" className="flex items-center gap-3 mb-5">
              <div className="bg-brand-orange p-2 rounded">
                <Dumbbell size={24} className="text-white" />
              </div>

              <span className="text-2xl font-bold tracking-wider">
                TITAN<span className="text-brand-orange">FITNESS</span>
              </span>
            </a>

            <p className="text-gray-400 leading-7 max-w-sm">
              Build strength, improve your fitness, and become the strongest
              version of yourself with Titan Fitness.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-5">Quick Links</h3>

            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-5">Follow Us</h3>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/15 px-4 py-2 rounded text-sm text-gray-300 hover:bg-brand-orange hover:border-brand-orange hover:text-white transition-all"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Titan Fitness. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-brand-orange transition-colors"
          >
            Back to top
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
