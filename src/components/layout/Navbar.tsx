import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { BRAND } from "@/data/hanaData";
import { HanaLogo } from "@/components/brand/HanaLogo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/", label: "Trang chủ" },
  { to: "/san-pham", label: "Sản phẩm" },
  { to: "/kiem-dinh", label: "Xưởng & Kiểm định" },
  { to: "/hop-tac-si", label: "Sỉ & OEM" },
  { to: "/lien-he", label: "Liên hệ" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-[#F5EBD6] bg-[#FFFDF7]/90 backdrop-blur-md">
      {/* Dải màu cầu vồng mảnh trên cùng */}
      <div className="h-1.5 w-full bg-[linear-gradient(90deg,#EC008C,#FACC15,#22C55E,#0EA5E9,#A855F7)]" />

      <div className="container flex h-20 items-center justify-between gap-4">
        <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <HanaLogo size="md" />
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full border-2 border-[#F5EBD6] bg-white/90 px-2 py-1.5 shadow-sm">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-bold transition-all",
                  isActive
                    ? "bg-[#EC008C] text-white hover:text-white shadow-sm"
                    : "text-[#1E1B4B] hover:bg-[#EC008C]/10 hover:text-[#EC008C]"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Nút CTA Desktop */}
        <div className="hidden md:flex items-center gap-2.5">
          <Button asChild variant="outline" size="sm">
            <a href={BRAND.phoneHref}>
              <Phone className="h-4 w-4 text-[#22C55E]" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
          </Button>
          <Button asChild size="sm">
            <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              <span>Nhắn Tin</span>
            </a>
          </Button>
        </div>

        {/* Nút Hamburger Mobile */}
        <button
          type="button"
          className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#F5EBD6] bg-white text-[#1E1B4B] shadow-sm"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Mở menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#F5EBD6] bg-white px-5 py-4 shadow-xl">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "rounded-2xl px-4 py-3 text-sm font-bold transition-colors",
                    isActive
                      ? "bg-[#EC008C] text-white"
                      : "bg-[#FFFDF7] text-[#1E1B4B] hover:bg-[#EC008C]/10"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Button asChild variant="secondary" size="sm">
              <a href={BRAND.phoneHref}>
                <Phone className="h-4 w-4" />
                Gọi Ngay
              </a>
            </Button>
            <Button asChild size="sm">
              <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" />
                Messenger
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
