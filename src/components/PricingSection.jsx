import PricingCard from "./PricingCard";

const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "$19",
    period: "/ month",
    description: "Clean foundation for small launches and personal showcases.",
    highlighted: false,
    features: [
      "Responsive landing layout",
      "Modular React components",
      "Standard email updates",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: "$49",
    period: "/ month",
    description: "Balanced setup for growing teams that need flexibility and speed.",
    highlighted: true,
    features: [
      "Everything in Starter",
      "Reusable UI section blocks",
      "Custom theme presets & support",
      "Fast build & deployment workflow",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    price: "$99",
    period: "/ month",
    description: "Tailored structure for multi-section products and client work.",
    highlighted: false,
    features: [
      "Everything in Growth",
      "Dedicated component guidelines",
      "Priority layout review",
    ],
  },
];

function PricingSection({ selectedPlan, onSelectPlan }) {
  return (
    <section id="pricing" className="bg-[#eaf0eb] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c99a48]/50 bg-[#fbfdfb] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#3d5646]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c99a48]" />
            Simple Plans
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#2b1a12] sm:text-4xl">
            Transparent{" "}
            <span className="border-b-2 border-[#c99a48] text-[#3c5847]">
              Pricing
            </span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#5c483d] sm:text-base">
            Selected plan:{" "}
            <span className="font-bold text-[#2b1a12]">{selectedPlan}</span>
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              name={plan.name}
              price={plan.price}
              period={plan.period}
              description={plan.description}
              features={plan.features}
              highlighted={plan.highlighted}
              isSelected={selectedPlan === plan.name}
              onSelectPlan={onSelectPlan}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PricingSection;