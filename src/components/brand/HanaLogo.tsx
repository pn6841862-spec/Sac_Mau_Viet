import React from "react";
import { cn } from "@/lib/utils";

interface HanaLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

/**
 * Logo chính thức của Hana Clay - tái hiện chính xác biểu tượng hoa vàng 5 cánh
 * với nhị hồng cánh sen và chữ HANA bo tròn viền trắng trên nền tròn.
 */
export const HanaLogo: React.FC<HanaLogoProps> = ({
  size = "md",
  showText = true,
  className,
}) => {
  const iconDimensions =
    size === "sm" ? "h-11 w-11" : size === "lg" ? "h-20 w-20" : "h-14 w-14";

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-full bg-white border-2 border-[#EC008C]/20 shadow-md p-1",
          iconDimensions
        )}
      >
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full overflow-visible"
          aria-label="Logo Hana Clay"
        >
          <defs>
            <radialGradient id="hanaPetalGrad" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF066" />
              <stop offset="65%" stopColor="#FFD400" />
              <stop offset="100%" stopColor="#F59E0B" />
            </radialGradient>
            <filter id="hanaStickerShadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#1E1B4B" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* 5 cánh hoa vàng phía trên chữ HANA */}
          <g transform="translate(60, 46)">
            <ellipse cx="-24" cy="-2" rx="14" ry="15" fill="url(#hanaPetalGrad)" />
            <ellipse cx="24" cy="-2" rx="14" ry="15" fill="url(#hanaPetalGrad)" />
            <ellipse cx="-15" cy="-18" rx="14" ry="16" fill="url(#hanaPetalGrad)" />
            <ellipse cx="15" cy="-18" rx="14" ry="16" fill="url(#hanaPetalGrad)" />
            <ellipse cx="0" cy="-23" rx="14" ry="17" fill="url(#hanaPetalGrad)" />

            {/* Nhị hoa hồng cánh sen tỏa ra từ tâm */}
            <path
              d="M -6 0 Q -15 -10 -17 -18 M -2 -1 Q -6 -13 -6 -22 M 2 -1 Q 6 -13 6 -22 M 6 0 Q 15 -10 17 -18"
              stroke="#EC008C"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="-17" cy="-19" r="2.2" fill="#EC008C" />
            <circle cx="-6" cy="-23" r="2.2" fill="#EC008C" />
            <circle cx="6" cy="-23" r="2.2" fill="#EC008C" />
            <circle cx="17" cy="-19" r="2.2" fill="#EC008C" />
          </g>

          {/* Chữ HANA hồng magenta với viền trắng dày kiểu sticker */}
          <g filter="url(#hanaStickerShadow)">
            <text
              x="60"
              y="84"
              textAnchor="middle"
              fontFamily="'Baloo 2', 'Fredoka', sans-serif"
              fontWeight="800"
              fontSize="33"
              letterSpacing="1"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="10"
              strokeLinejoin="round"
            >
              HANA
            </text>
            <text
              x="60"
              y="84"
              textAnchor="middle"
              fontFamily="'Baloo 2', 'Fredoka', sans-serif"
              fontWeight="800"
              fontSize="33"
              letterSpacing="1"
              fill="#EC008C"
            >
              HANA
            </text>
          </g>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#1E1B4B]">
            Hana <span className="text-[#EC008C]">Clay</span>
          </span>
          <span className="text-[11px] sm:text-xs font-semibold text-[#16A34A]">
            Sắc màu Việt, sáng tạo Việt
          </span>
        </div>
      )}
    </div>
  );
};
