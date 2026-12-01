import { Button } from "flowbite-react";

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-[#281811] via-[#3c5646] to-[#65846f] text-[#f8f6f2]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
        {/* Left Content */}
        <div className="space-y-6 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6ab5c]/55 bg-[#281811]/45 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#ebd09a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d6ab5c]" />
            Smart App Showcase
          </span>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Showcase Your App with{" "}
            <span className="border-b-2 border-[#d6ab5c] pb-0.5 text-[#dce9df]">
              SoftLand
            </span>
          </h1>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-[#e6ede8]/90 sm:text-lg lg:mx-0">
            Present product features, workflows, and pricing clearly on every
            screen size with a clean, fast, and responsive landing experience.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 lg:justify-start">
            <Button
              href="#features"
              size="lg"
              className="border border-[#d6ab5c]/60 bg-[#281811] text-[#faf7f2] hover:bg-[#3a2319] focus:ring-[#d6ab5c]/40"
            >
              Explore Features
            </Button>
            <a
              href="#pricing"
              className="rounded-lg border border-[#d9e4dc]/40 px-5 py-2.5 text-sm font-semibold text-[#f3f7f4] transition hover:border-[#d6ab5c] hover:bg-white/10"
            >
              View Plans
            </a>
          </div>
        </div>

        {/* Right Phone / App Preview Card */}
        <div className="mx-auto w-full max-w-sm">
          <div className="rounded-3xl border border-[#d6ab5c]/35 bg-[#281811]/40 p-6 shadow-2xl backdrop-blur-md">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#dce7df]">
                Live Preview
              </span>
              <span className="rounded-full border border-[#d6ab5c]/45 bg-[#55745f]/50 px-2.5 py-0.5 text-xs font-medium text-[#f2dfb7]">
                Responsive
              </span>
            </div>

            <div className="space-y-3 rounded-2xl border border-[#e3d7c8] bg-[#fbf9f5] p-5 text-[#2b1a12]">
              <div className="flex items-center justify-between border-b border-[#e8dfd3] pb-3">
                <div>
                  <p className="text-xs text-[#6b5549]">Weekly Growth</p>
                  <p className="text-xl font-bold text-[#281811]">+48.6%</p>
                </div>
                <span className="rounded-lg border border-[#d6ab5c]/50 bg-[#edf3ee] px-2.5 py-1 text-xs font-semibold text-[#3b5646]">
                  SoftLand UI
                </span>
              </div>

              <div className="space-y-2 pt-1 text-xs text-[#543f34]">
                <div className="flex justify-between">
                  <span>Component Modularity</span>
                  <span className="font-semibold text-[#281811]">Ready</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#e5ece7]">
                  <div className="h-full w-5/6 rounded-full bg-gradient-to-r from-[#4b6c57] to-[#c99a48]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;