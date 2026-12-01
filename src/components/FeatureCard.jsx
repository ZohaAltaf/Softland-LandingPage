import { memo } from "react";

const FeatureCard = memo(function FeatureCard({ index, title, description, tag }) {
  return (
    <div className="group rounded-2xl border border-[#cfd9d1] bg-[#fbfdfb] p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#c99a48]/70 hover:shadow-md">
      <div className="mb-4 flex items-center justify-between border-b border-[#e4ece5] pb-3">
        <span className="text-xs font-bold tracking-widest text-[#4c6e58]">
          {index}
        </span>
        <span className="rounded-full border border-[#d6ab5c]/50 bg-[#f7f3ea] px-2.5 py-0.5 text-[11px] font-semibold text-[#593c2a]">
          {tag}
        </span>
      </div>

      <h3 className="mb-2 text-lg font-bold text-[#2b1a12] transition group-hover:text-[#3b5846]">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-[#52433b]">{description}</p>

      <div className="mt-5 h-0.5 w-10 rounded-full bg-[#c99a48]/70 transition-all duration-200 group-hover:w-16 group-hover:bg-[#c99a48]" />
    </div>
  );
});

export default FeatureCard;