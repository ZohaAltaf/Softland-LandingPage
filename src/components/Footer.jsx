function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[#c99a48]/35 bg-[#281811] text-[#e6ede8]"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        {/* Brand */}
        <div className="space-y-3 md:col-span-2">
          <a
            href="#hero"
            className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-white"
          >
            <span>SoftLand</span>
            <span className="h-2 w-2 rounded-full bg-[#d6ab5c]" />
          </a>
          <p className="max-w-md text-sm leading-relaxed text-[#c9d6cd]">
            Modern responsive landing page built with React, Vite, Tailwind CSS,
            and Flowbite using clean component structure.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#ebd09a]">
            Sections
          </h4>
          <ul className="space-y-2 text-sm text-[#dce6df]">
            <li>
              <a href="#hero" className="transition hover:text-[#ebd09a]">
                Home
              </a>
            </li>
            <li>
              <a href="#features" className="transition hover:text-[#ebd09a]">
                Features
              </a>
            </li>
            <li>
              <a href="#pricing" className="transition hover:text-[#ebd09a]">
                Pricing
              </a>
            </li>
          </ul>
        </div>

        {/* Contact / Note */}
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#ebd09a]">
            Project
          </h4>
          <ul className="space-y-2 text-sm text-[#dce6df]">
            <li className="text-[#c9d6cd]">React Assignment 03</li>
            <li className="text-[#c9d6cd]">Sage • Brown • Subtle Gold</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-[#b5c5ba] sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} SoftLand. All rights reserved.</p>
          <p className="text-[#ebd09a]/90">Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;