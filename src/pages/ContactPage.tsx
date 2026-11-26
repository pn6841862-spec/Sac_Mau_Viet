import React from "react";
import { Facebook, HelpCircle, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BRAND, FAQS } from "@/data/hanaData";
import { QuoteRequestForm } from "@/components/shared/QuoteRequestForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const ContactPage: React.FC = () => {
  return (
    <div className="py-10 sm:py-14 space-y-14">
      <div className="container space-y-12">
        {/* Header liên hệ */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="default">Kết Nối Với Hana Clay</Badge>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E1B4B]">
            Tư Vấn Mua Lẻ, Nhập Sỉ & <span className="text-[#EC008C]">Giải Đáp Nhanh</span>
          </h1>
          <p className="text-muted-foreground">
            Đội ngũ Hana Clay luôn sẵn sàng hỗ trợ ba mẹ chọn bộ đất nặn phù hợp cho bé
            và tư vấn báo giá tận xưởng cho các đối tác trên toàn quốc.
          </p>
        </div>

        {/* 3 thẻ kênh liên hệ nhanh */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="clay-card p-6 space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#22C55E] text-white shadow">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-extrabold text-[#1E1B4B]">
              Hotline / Zalo Trực Tiếp
            </h3>
            <p className="text-sm text-muted-foreground">
              Gọi hoặc kết bạn Zalo để nhận báo giá sỉ, hình ảnh xưởng & giấy kiểm định nhanh nhất.
            </p>
            <Button asChild variant="secondary" className="w-full">
              <a href={BRAND.phoneHref}>{BRAND.phoneDisplay}</a>
            </Button>
          </div>

          <div className="clay-card p-6 space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EC008C] text-white shadow">
              <MessageCircle className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-extrabold text-[#1E1B4B]">
              Facebook Messenger
            </h3>
            <p className="text-sm text-muted-foreground">
              Nhắn tin trực tiếp cho fanpage chính thức để được tư vấn mẫu mã và chốt đơn nhanh.
            </p>
            <Button asChild className="w-full">
              <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
                Nhắn Tin Ngay
              </a>
            </Button>
          </div>

          <div className="clay-card p-6 space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0EA5E9] text-white shadow">
              <Facebook className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-extrabold text-[#1E1B4B]">
              Fanpage Chính Thức
            </h3>
            <p className="text-sm text-muted-foreground">
              Theo dõi hơn {BRAND.followers} để xem video hậu trường sản xuất & sản phẩm mới nhất.
            </p>
            <Button asChild variant="outline" className="w-full">
              <a href={BRAND.facebookHref} target="_blank" rel="noreferrer">
                Mở Trang Facebook
              </a>
            </Button>
          </div>
        </div>

        {/* FAQ + Form */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-2">
              <Badge variant="sky">
                <HelpCircle className="h-3.5 w-3.5" />
                Câu Hỏi Thường Gặp (FAQ)
              </Badge>
              <h2 className="font-display text-3xl font-extrabold text-[#1E1B4B]">
                Giải Đáp Cho Ba Mẹ & Đối Tác
              </h2>
            </div>

            <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
              {FAQS.map((item, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="clay-card p-5 bg-[#22C55E]/10 border-[#22C55E]/30 flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 shrink-0 text-[#16A34A]" />
              <p className="text-xs sm:text-sm font-semibold text-[#1E1B4B]">
                Cam kết: Sản phẩm 100% Made in Vietnam · Đầy đủ giấy kiểm định chất lượng & hóa đơn VAT.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <QuoteRequestForm />
          </div>
        </div>
      </div>
    </div>
  );
};
