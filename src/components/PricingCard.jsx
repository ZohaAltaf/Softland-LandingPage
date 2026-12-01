import { memo } from "react";
import { Button } from "flowbite-react";

const PricingCard = memo(function PricingCard({
  name,
  price,
  period,
  description,
  features,
  highlighted = false,
  isSelected,
  onSelectPlan,
}) {
  const activeStyle = highlighted || isSelected;

  return (
    <div
      className={`flex flex-col justify-between rounded-2xl p-7 transition duration-200 ${
        activeStyle
          ? "border-2 border-[#c99a48] bg-[#281811] text-[#f8f6f2] shadow-xl sm:-translate-y-2"
          : "border border-[#cfd9d1] bg-[#fbfdfb] text-[#2b1a12] shadow-sm hover:border-[#5c7d67]"
      }`}
    >
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3
            className={`text-lg font-bold ${
              activeStyle ? "text-white" : "text-[#2b1a12]"
            }`}
          >
            {name}
          </h3>
          {isSelected ? (
            <span className="rounded-full border border-[#d6ab5c]/60 bg-[#3c5646] px-2.5 py-0.5 text-[11px] font-semibold text-[#ebd09a]">
              Selected
            </span>
          ) : (
            highlighted && (
              <span className="rounded-full border border-[#d6ab5c]/60 bg-[#3c5646] px-2.5 py-0.5 text-[11px] font-semibold text-[#ebd09a]">
                Popular
              </span>
            )
          )}
        </div>

        <p
          className={`text-sm leading-relaxed ${
            activeStyle ? "text-[#dce6df]" : "text-[#5c483d]"
          }`}
        >
          {description}
        </p>

        <div
          className={`my-6 flex items-baseline gap-1 border-y py-4 ${
            activeStyle ? "border-white/15" : "border-[#e4ece5]"
          }`}
        >
          <span
            className={`text-3xl font-extrabold ${
              activeStyle ? "text-[#ebd09a]" : "text-[#2b1a12]"
            }`}
          >
            {price}
          </span>
          <span
            className={`text-xs ${
              activeStyle ? "text-[#c8d6cc]" : "text-[#6d584c]"
            }`}
          >
            {period}
          </span>
        </div>

        <ul className="space-y-2.5 text-sm">
          {features.map((feature, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-2.5 ${
                activeStyle ? "text-[#eef4ef]" : "text-[#47352b]"
              }`}
            >
              <span
                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                  activeStyle ? "bg-[#d6ab5c]" : "bg-[#5c7d67]"
                }`}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <Button
          type="button"
          onClick={() => onSelectPlan(name)}
          className={`w-full ${
            activeStyle
              ? "border border-[#d6ab5c]/70 bg-[#5c7d67] text-white hover:bg-[#4a6854] focus:ring-[#d6ab5c]/40"
              : "border border-[#c99a48]/50 bg-[#2b1a12] text-[#f8f6f2] hover:bg-[#3d261b] focus:ring-[#c99a48]/40"
          }`}
        >
          {isSelected ? `${name} Selected` : `Choose ${name}`}
        </Button>
      </div>
    </div>
  );
});

export default PricingCard;