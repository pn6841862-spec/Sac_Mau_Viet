import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, Facebook, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BRAND } from "@/data/hanaData";
import { HanaLogo } from "@/components/brand/HanaLogo";
import { Button } from "@/components/ui/button";

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyPhone = () => {
    navigator.clipboard.writeText(BRAND.phoneDisplay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative mt-16 border-t-4 border-[#EC008C]/20 bg-white">
      <div className="h-2 w-full bg-[linear-gradient(90deg,#EC008C,#FACC15,#22C55E,#0EA5E9,#A855F7)]" />

      <div className="container py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Cột thương hiệu */}
          <div className="md:col-span-5 space-y-4">
            <HanaLogo size="lg" />
            <p className="text-sm leading-relaxed text-muted-foreground max-w-md">
              <strong>{BRAND.fullName}</strong> — Thương hiệu đất nặn tự khô sản xuất
              100% tại Việt Nam. Màu sắc rực rỡ, mềm mịn hạn chế dính tay, có giấy kiểm
              định an toàn cho bé từ 3+ tuổi và chứng nhận ISO.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#22C55E]/10 px-3.5 py-1.5 text-xs font-bold text-[#15803D]">
              <ShieldCheck className="h-4 w-4" />
              <span>Hàng Việt Cho Bé Việt · Có Hóa Đơn VAT</span>
            </div>
          </div>

          {/* Cột điều hướng 5 trang */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-lg font-extrabold text-[#1E1B4B]">
              Khám Phá Hana Clay
            </h4>
            <ul className="space-y-2 text-sm font-medium text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-[#EC008C] transition-colors">
                  Trang chủ (Landing Page)
                </Link>
              </li>
              <li>
                <Link to="/san-pham" className="hover:text-[#EC008C] transition-colors">
                  Bộ sưu tập Sản phẩm
                </Link>
              </li>
              <li>
                <Link to="/kiem-dinh" className="hover:text-[#EC008C] transition-colors">
                  Quy trình Xưởng & Kiểm định
                </Link>
              </li>
              <li>
                <Link to="/hop-tac-si" className="hover:text-[#EC008C] transition-colors">
                  Đối tác Sỉ & Gia công OEM
                </Link>
              </li>
              <li>
                <Link to="/lien-he" className="hover:text-[#EC008C] transition-colors">
                  Liên hệ & Hỏi đáp (FAQ)
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột liên hệ trực tiếp */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-lg font-extrabold text-[#1E1B4B]">
              Kết Nối Trực Tiếp
            </h4>
            <div className="rounded-2xl border-2 border-[#F5EBD6] bg-[#FFFDF7] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 font-display text-xl font-extrabold text-[#EC008C]"
                >
                  <Phone className="h-5 w-5 text-[#22C55E]" />
                  {BRAND.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={copyPhone}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold border border-[#F5EBD6] hover:border-[#EC008C]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                      Đã chép
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Sao chép
                    </>
                  )}
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm" className="flex-1">
                  <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Messenger
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="flex-1">
                  <a href={BRAND.facebookHref} target="_blank" rel="noreferrer">
                    <Facebook className="h-4 w-4 text-[#0EA5E9]" />
                    Fanpage
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#F5EBD6] pt-6 sm:pr-16 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {BRAND.fullName}. Giữ nguyên bản quyền nhận diện thương hiệu.</p>
          <p className="font-semibold text-[#1E1B4B]">
            Made in Vietnam 🇻🇳 · Sắc màu tươi sáng · An toàn cho bé
          </p>
        </div>
      </div>
    </footer>
  );
};
