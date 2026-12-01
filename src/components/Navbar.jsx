import { useState } from "react";
import { Button } from "flowbite-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#c8d5cb] bg-[#f4f7f4]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[#2b1a12]"
        >
          <span>SoftLand</span>
          <span className="h-2 w-2 rounded-full bg-[#c99a48]" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[#3f2c22] transition hover:text-[#4c6e58]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            href="#pricing"
            size="sm"
            className="border border-[#c99a48]/50 bg-[#2b1a12] text-[#f7f4ee] hover:bg-[#3d261b] focus:ring-[#c99a48]/40"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#2b1a12] hover:bg-[#e1ebe3] md:hidden"
        >
          <span className="text-xl leading-none">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#c8d5cb] bg-[#f4f7f4] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#2f1d14] hover:bg-[#e1ebe3] hover:text-[#4c6e58]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <Button
                href="#pricing"
                size="sm"
                className="w-full border border-[#c99a48]/50 bg-[#2b1a12] text-[#f7f4ee] hover:bg-[#3d261b] focus:ring-[#c99a48]/40"
                onClick={() => setMenuOpen(false)}
              >
                Get Started
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
