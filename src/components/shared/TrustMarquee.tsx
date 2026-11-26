import React from "react";
import { TRUST_MARQUEE_ITEMS } from "@/data/hanaData";
import { Sparkles } from "lucide-react";

export const TrustMarquee: React.FC = () => {
  const repeated = [...TRUST_MARQUEE_ITEMS, ...TRUST_MARQUEE_ITEMS];

  return (
    <div className="relative w-full overflow-hidden border-y-2 border-[#F5EBD6] bg-white/90 py-3.5 backdrop-blur">
      <div className="flex w-max animate-marquee items-center gap-6">
        {repeated.map((item, idx) => (
          <div
            key={idx}
            className="inline-flex items-center gap-2.5 rounded-full border-2 px-4 py-1.5 text-sm font-bold shadow-sm"
            style={{
              borderColor: `${item.color}35`,
              backgroundColor: `${item.color}12`,
              color: item.color,
            }}
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            <span className="whitespace-nowrap text-[#1E1B4B]">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
