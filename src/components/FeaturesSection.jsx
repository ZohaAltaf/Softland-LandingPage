import FeatureCard from "./FeatureCard";

const FEATURES_LIST = [
  {
    id: "modular-ui",
    index: "01",
    tag: "Components",
    title: "Clean Component Split",
    description:
      "Sections are broken into focused, easy-to-read React components so layout updates stay clean and predictable.",
  },
  {
    id: "responsive-grid",
    index: "02",
    tag: "Layout",
    title: "Mobile-First Responsiveness",
    description:
      "Adapts smoothly across phones, tablets, and wide desktop screens using Tailwind CSS flex and grid utilities.",
  },
  {
    id: "reusable-cards",
    index: "03",
    tag: "Re-useability",
    title: "Reusable UI Blocks",
    description:
      "Shared cards, buttons, and section wrappers receive props cleanly instead of duplicating markup across pages.",
  },
  {
    id: "fast-rendering",
    index: "04",
    tag: "Rendering",
    title: "Predictable State Updates",
    description:
      "UI state stays isolated to what actually changes, keeping interactions snappy without unnecessary clutter.",
  },
  {
    id: "flowbite-polish",
    index: "05",
    tag: "Flowbite",
    title: "Accessible Controls",
    description:
      "Combines Flowbite React components with custom sage green, dark brown, and subtle gold styling.",
  },
  {
    id: "ready-to-ship",
    index: "06",
    tag: "Deployment",
    title: "Production Ready",
    description:
      "Structured with Vite for fast builds and effortless deployment to GitHub, Vercel, or Netlify.",
  },
];

function FeaturesSection() {
  return (
    <section id="features" className="bg-[#f4f7f4] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c99a48]/50 bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-[#3d5646]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c99a48]" />
            Why SoftLand
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#2b1a12] sm:text-4xl">
            Built for Clarity and{" "}
            <span className="border-b-2 border-[#c99a48] text-[#3c5847]">
              Everyday Speed
            </span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#5c483d] sm:text-base">
            Every section is organized for easy maintenance, responsive spacing,
            and a calm, grounded visual hierarchy.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES_LIST.map((item) => (
            <FeatureCard
              key={item.id}
              index={item.index}
              tag={item.tag}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;