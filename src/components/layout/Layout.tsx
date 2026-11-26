import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/data/hanaData";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Nút liên hệ nổi góc dưới phải */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
        <a
          href={BRAND.phoneHref}
          aria-label="Gọi Hotline Hana Clay"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-lg border-2 border-white transition-transform hover:scale-110"
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href={BRAND.messengerHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Nhắn tin Facebook Messenger Hana Clay"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EC008C] text-white shadow-lg border-2 border-white transition-transform hover:scale-110"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
};
