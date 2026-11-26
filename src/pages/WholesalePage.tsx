import React from "react";
import { CheckCircle2, Factory, FileSpreadsheet, PackageCheck, Phone, Sparkles } from "lucide-react";
import { BRAND, WHOLESALE_TIERS } from "@/data/hanaData";
import { QuoteRequestForm } from "@/components/shared/QuoteRequestForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const WholesalePage: React.FC = () => {
  return (
    <div className="py-10 sm:py-14 space-y-14">
      <div className="container space-y-12">
        {/* Hero B2B */}
        <div className="clay-card p-7 sm:p-10 bg-gradient-to-br from-[#EC008C] via-[#F43F5E] to-[#FB923C] text-white border-white">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge className="bg-white text-[#EC008C]">
                <Factory className="h-3.5 w-3.5" />
                Đối Tác Sản Xuất Số Lượng Lớn
              </Badge>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
                Nhập Sỉ Tận Xưởng & Gia Công Thương Hiệu Riêng (OEM / ODM)
              </h1>
              <p className="text-white/95 text-sm sm:text-base leading-relaxed">
                Hana Clay trực tiếp sản xuất 100% tại Việt Nam với năng lực cung ứng lớn cho nhà
                sách, shop đồ chơi, trường mầm non và đối tác cần đóng gói thương hiệu riêng.
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5 text-sm font-bold pt-1">
                {[
                  "Màu sắc & số lượng linh hoạt theo yêu cầu",
                  "Đóng gói thương hiệu riêng (OEM/ODM)",
                  "Năng lực lớn — giao hàng đúng tiến độ",
                  "Có giấy kiểm định, ISO & xuất hóa đơn VAT",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FACC15]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Button asChild variant="accent" size="lg">
                  <a href={BRAND.phoneHref}>
                    <Phone className="h-4 w-4" />
                    Gọi Báo Giá Sỉ: {BRAND.phoneDisplay}
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border-4 border-white bg-white/95 p-4 text-[#1E1B4B] shadow-2xl space-y-3">
                <img
                  src="/images/product-mat-troi-nho-price.jpg"
                  alt="Bảng giá sỉ đất nặn Mặt Trời Nhỏ Hana Clay"
                  className="h-52 w-full rounded-2xl object-cover"
                />
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#16A34A]">Sẵn kho giao ngay</span>
                  <span className="text-[#EC008C]">Có VAT · Kiểm định chất lượng</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bảng giá sỉ tham khảo dòng Mặt Trời Nhỏ */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <Badge variant="orange">
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Bảng Giá Sỉ Tham Khảo Từ Fanpage
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1B4B]">
              Mức Chiết Khấu Dòng <span className="text-[#EC008C]">Mặt Trời Nhỏ</span>
            </h2>
            <p className="text-sm text-muted-foreground">
              Giá tận xưởng không qua trung gian. Với đơn OEM/ODM hoặc số lượng lớn hơn, vui lòng liên hệ để có mức giá tốt nhất.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {WHOLESALE_TIERS.map((t) => (
              <div
                key={t.tier}
                className={`clay-card p-6 sm:p-7 flex flex-col justify-between space-y-5 ${
                  t.highlight
                    ? "border-[#EC008C] bg-gradient-to-b from-[#FDF2F8] to-white ring-4 ring-[#EC008C]/10"
                    : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#16A34A]">
                      {t.tier}
                    </span>
                    {t.highlight && (
                      <Badge variant="default">
                        <Sparkles className="h-3 w-3" />
                        Phổ biến nhất
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-[#1E1B4B]">
                    {t.quantity}
                  </h3>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#EC008C]">
                    {t.unitPrice}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t.note}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F5EBD6] flex items-center gap-2 text-xs font-bold text-[#1E1B4B]">
                  <PackageCheck className="h-4 w-4 text-[#22C55E]" />
                  <span>Hỗ trợ xuất VAT & giấy kiểm định</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Form yêu cầu báo giá */}
        <section className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <Badge variant="purple">Quy Trình Hợp Tác OEM/ODM</Badge>
            <h2 className="font-display text-3xl font-extrabold text-[#1E1B4B]">
              Đặt Sản Xuất Theo Yêu Cầu Trong 3 Bước
            </h2>
            <div className="space-y-3">
              {[
                {
                  num: "1",
                  title: "Chọn quy cách & bảng màu",
                  desc: "Tùy chỉnh số màu (12/24/36 màu hoặc đơn sắc), trọng lượng từng viên và kiểu túi/khay.",
                },
                {
                  num: "2",
                  title: "Duyệt mẫu & báo giá tận xưởng",
                  desc: "Hana Clay gửi mẫu thử chất đất thực tế và báo giá minh bạch theo sản lượng.",
                },
                {
                  num: "3",
                  title: "Sản xuất khép kín & giao đúng hẹn",
                  desc: "Bàn giao thành phẩm kèm chứng nhận kiểm định chất lượng, ISO và hóa đơn VAT.",
                },
              ].map((step) => (
                <div key={step.num} className="clay-card p-4 flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EC008C] font-display font-extrabold text-white">
                    {step.num}
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-[#1E1B4B]">{step.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteRequestForm />
          </div>
        </section>
      </div>
    </div>
  );
};
