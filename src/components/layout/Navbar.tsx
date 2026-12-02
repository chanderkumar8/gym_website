
import { useState } from "react";
import { ArrowUpRight, Dumbbell, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-22 max-w-7xl items-center
                   justify-between px-5 md:px-8 lg:px-12"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2"
          aria-label="Titan Fitness Home"
        >
          <Dumbbell
            size={30}
            strokeWidth={2.5}
            className="text-brand-orange"
          />

          <span className="font-heading text-2xl font-bold
                           tracking-wide text-white">
            TITAN
            <span className="text-brand-orange"> FITNESS</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold uppercase
                         tracking-wider text-gray-200
                         transition-colors hover:text-brand-orange
                         focus-visible:text-brand-orange"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#membership"
          className="hidden items-center gap-2 bg-brand-orange
                     px-6 py-3 text-sm font-extrabold
                     uppercase tracking-wide text-black
                     transition-all duration-300
                     hover:bg-orange-400 lg:inline-flex"
        >
          Join Now
          <ArrowUpRight size={18} />
        </a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-md border border-white/20
                     p-2 text-white lg:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#141414]
                     px-6 py-6 shadow-2xl lg:hidden"
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="font-heading text-xl uppercase
                           tracking-wide text-white
                           transition-colors hover:text-brand-orange"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#membership"
              onClick={closeMenu}
              className="mt-2 flex items-center justify-center
                         gap-2 bg-brand-orange px-6 py-3
                         font-bold uppercase text-black"
            >
              Join Now
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
