import React, { useState } from "react";
import { Award, CheckCircle2, Factory, FileCheck2, ShieldCheck, ZoomIn } from "lucide-react";
import { GALLERY_PHOTOS, PRODUCTION_STEPS, BRAND } from "@/data/hanaData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const FactoryPage: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof GALLERY_PHOTOS)[number] | null>(
    null
  );

  return (
    <div className="py-10 sm:py-14 space-y-14">
      <div className="container space-y-12">
        {/* Hero giới thiệu xưởng */}
        <div className="clay-card p-7 sm:p-10 bg-gradient-to-br from-white via-[#F0FDF4] to-[#EFF6FF]">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="secondary">
                <Factory className="h-3.5 w-3.5" />
                100% Sản Xuất Tại Việt Nam
              </Badge>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E1B4B]">
                Từ Xưởng Sản Xuất <span className="text-[#22C55E]">Đến Tay Bé</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Không nhập khẩu, không qua trung gian — <strong>Hana Clay</strong> trực tiếp sản
                xuất từ A đến Z ngay tại Việt Nam với máy móc hiện đại, quy trình khép kín và kiểm
                định chất lượng từng công đoạn để ba mẹ hoàn toàn yên tâm cho bé chơi mỗi ngày.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <div className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-bold border border-[#F5EBD6] shadow-sm">
                  <ShieldCheck className="h-5 w-5 text-[#22C55E]" />
                  <span>An toàn cho da trẻ em</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-bold border border-[#F5EBD6] shadow-sm">
                  <Award className="h-5 w-5 text-[#EC008C]" />
                  <span>Chứng nhận ISO & VAT</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <img
                src="/images/workshop-machinery.jpg"
                alt="Máy móc xưởng Hana Clay"
                className="h-44 w-full rounded-2xl border-4 border-white object-cover shadow-lg"
              />
              <img
                src="/images/workshop-packing-staff.jpg"
                alt="Nhân viên đóng gói Hana Clay"
                className="h-44 w-full rounded-2xl border-4 border-white object-cover shadow-lg mt-4"
              />
            </div>
          </div>
        </div>

        {/* Bento Grid 4 Bước Sản Xuất */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <Badge variant="default">Quy Trình Nghiêm Ngặt</Badge>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1B4B]">
              4 Công Đoạn Kiểm Soát Không Thỏa Hiệp
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PRODUCTION_STEPS.map((step) => (
              <div
                key={step.step}
                className="clay-card overflow-hidden grid sm:grid-cols-12 items-stretch"
              >
                <div className="sm:col-span-5 relative min-h-[180px]">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className="absolute top-3 left-3 rounded-full px-3 py-1 font-display text-sm font-extrabold text-white shadow"
                    style={{ backgroundColor: step.color }}
                  >
                    Bước {step.step}
                  </span>
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-center space-y-2">
                  <h3 className="font-display text-xl font-extrabold text-[#1E1B4B]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hồ sơ Kiểm định & Chứng nhận ISO */}
        <section className="clay-card p-7 sm:p-10 bg-gradient-to-r from-[#EFF6FF] via-white to-[#FDF2F8]">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="sky">
                <FileCheck2 className="h-3.5 w-3.5" />
                Minh Bạch Giấy Tờ Pháp Lý
              </Badge>
              <h2 className="font-display text-3xl font-extrabold text-[#1E1B4B]">
                Không Chỉ Là Lời Hứa — Hana Có Giấy Kiểm Định Minh Bạch
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Trước khi đến tay bé, mỗi lô đất nặn Hana đều trải qua kiểm tra thành phần nguyên
                liệu, độ an toàn với da trẻ em và màu sắc không độc hại. Đầy đủ hồ sơ kiểm định,
                chứng nhận ISO và hóa đơn VAT cho trường học, nhà sách và đại lý.
              </p>
              <ul className="grid sm:grid-cols-2 gap-2.5 text-sm font-semibold">
                {[
                  "Kiểm tra thành phần nguyên liệu",
                  "Kiểm tra độ an toàn với da trẻ em",
                  "Kiểm tra màu sắc không độc hại",
                  "Chứng nhận ISO & Hóa đơn VAT",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="rounded-3xl border-4 border-white bg-white p-5 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display font-extrabold text-[#EC008C]">
                    HỒ SƠ CHẤT LƯỢNG HANA CLAY
                  </span>
                  <Badge variant="secondary">Đạt Chuẩn</Badge>
                </div>
                <img
                  src="/images/product-mat-troi-nho-price.jpg"
                  alt="Chứng nhận VAT và kiểm định chất lượng Hana Clay"
                  className="h-48 w-full rounded-2xl object-cover border border-[#F5EBD6]"
                />
                <Button asChild className="w-full" size="sm">
                  <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
                    Yêu cầu gửi bản scan giấy kiểm định & ISO
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Thư viện ảnh thực tế từ Fanpage */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <Badge variant="accent">Hình Ảnh Thực Tế Tại Xưởng</Badge>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1E1B4B]">
                Thư Viện Xưởng Sản Xuất & Thành Phẩm
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">Bấm vào ảnh bất kỳ để phóng to</p>
          </div>

          <div className="grid gap-4 grid-cols-2 md:grid-cols-3">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                className="group relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-md text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-48 sm:h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90" />
                <div className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-[#1E1B4B] opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="inline-block rounded-full bg-[#EC008C] px-2.5 py-0.5 text-[10px] font-bold mb-1">
                    {photo.category}
                  </span>
                  <p className="text-xs sm:text-sm font-bold leading-snug">{photo.title}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Modal phóng to ảnh */}
      <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
        <DialogContent>
          {selectedPhoto && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedPhoto.title}</DialogTitle>
              </DialogHeader>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="w-full max-h-[65vh] rounded-2xl object-contain bg-[#FFFDF7]"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
