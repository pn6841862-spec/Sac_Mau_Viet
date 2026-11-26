import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Star } from "lucide-react";
import { HanaLogo } from "./HanaLogo";

/**
 * Khối minh họa trung tâm Hero lấy cảm hứng trực tiếp từ ảnh bìa Facebook Hana Clay:
 * Nền xanh lá thiên nhiên, lâu đài đất nặn, linh vật ngôi sao xanh và các túi đất sét 36/24/12 màu.
 */
export const HeroClayVisual: React.FC = () => {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Khung chính mô phỏng thế giới đất nặn xanh tươi rực rỡ */}
      <div className="relative overflow-hidden rounded-[2.25rem] border-4 border-white bg-gradient-to-br from-[#22C55E] via-[#4ADE80] to-[#15803D] p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(22,163,74,0.45)]">
        {/* Ánh sáng mặt trời và mây trang trí */}
        <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#FACC15]/35 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-[#EC008C]/20 blur-2xl" />

        {/* Header nhỏ bên trong banner */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-[#15803D] shadow-sm">
            <ShieldCheck className="h-4 w-4 text-[#EC008C]" />
            <span>100% Made in Vietnam</span>
          </div>
          <div className="inline-flex items-center gap-1 rounded-full bg-[#FACC15] px-3 py-1 text-xs font-extrabold text-[#422006] shadow-sm">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span>Bé 3+ Tuổi</span>
          </div>
        </div>

        {/* Sân khấu sản phẩm + linh vật */}
        <div className="relative z-10 grid grid-cols-12 items-end gap-3 pt-2 pb-6">
          {/* Linh vật tròn xanh lá cầm ngôi sao (lấy cảm hứng từ cover banner) */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="col-span-5 flex flex-col items-center"
          >
            <div className="relative">
              {/* Ngôi sao vàng bay phía trên */}
              <motion.div
                animate={{ rotate: [-6, 6, -6], y: [0, -4, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="mb-1 flex justify-center"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FACC15] text-2xl shadow-md border-2 border-white rotate-12">
                  ⭐
                </div>
              </motion.div>
              {/* Nhân vật đất nặn xanh cười tươi */}
              <div className="relative mx-auto flex h-28 w-28 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full bg-gradient-to-b from-[#A3E635] to-[#4D7C0F] border-4 border-white shadow-xl">
                <div className="flex items-center gap-4 mb-1">
                  <span className="h-3.5 w-3 rounded-full bg-[#1E1B4B] relative">
                    <span className="absolute top-0.5 left-0.5 h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  <span className="h-3.5 w-3 rounded-full bg-[#1E1B4B] relative">
                    <span className="absolute top-0.5 left-0.5 h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                </div>
                <div className="flex items-center gap-6 -mt-1">
                  <span className="h-2.5 w-3.5 rounded-full bg-[#FB7185]/70" />
                  <span className="h-2.5 w-3.5 rounded-full bg-[#FB7185]/70" />
                </div>
                <div className="mt-1 h-4 w-7 rounded-b-full bg-[#EC008C] border-2 border-[#1E1B4B]" />
              </div>
              {/* Dải chữ nổi */}
              <div className="mt-2 rounded-xl bg-white/95 px-2.5 py-1 text-center shadow-md">
                <p className="text-[11px] font-extrabold text-[#15803D]">Mềm mịn dễ nặn</p>
              </div>
            </div>
          </motion.div>

          {/* Bộ túi Đất sét tự khô HANA 36 màu & 24 màu */}
          <div className="col-span-7 flex items-end justify-center gap-2.5">
            {/* Túi 36 màu */}
            <motion.div
              whileHover={{ y: -6, rotate: -2 }}
              className="relative w-32 sm:w-36 rounded-2xl border-[3px] border-white bg-gradient-to-b from-[#4ADE80] to-[#16A34A] p-2.5 shadow-xl"
            >
              <div className="flex justify-center -mt-5 mb-1">
                <HanaLogo size="sm" showText={false} />
              </div>
              <p className="text-center font-display text-xs font-extrabold text-white drop-shadow">
                ĐẤT SÉT TỰ KHÔ
              </p>
              <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-xl bg-white/90 p-1.5">
                {[
                  "#F43F5E",
                  "#FB923C",
                  "#FACC15",
                  "#22C55E",
                  "#0EA5E9",
                  "#A855F7",
                  "#EC008C",
                  "#14B8A6",
                  "#F59E0B",
                ].map((c, idx) => (
                  <span
                    key={idx}
                    className="h-3.5 rounded-full shadow-inner"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between rounded-lg bg-[#FB923C] px-2 py-0.5 text-[10px] font-extrabold text-white">
                <span>🐯 HANA</span>
                <span>36 MÀU</span>
              </div>
            </motion.div>

            {/* Túi 24 màu */}
            <motion.div
              whileHover={{ y: -6, rotate: 2 }}
              className="relative w-24 sm:w-28 rounded-2xl border-[3px] border-white bg-gradient-to-b from-[#38BDF8] to-[#0284C7] p-2 shadow-xl"
            >
              <div className="mx-auto mb-1 flex h-6 w-12 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-[#EC008C]">
                HANA
              </div>
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-white/90 p-1.5">
                {["#EC008C", "#FACC15", "#22C55E", "#A855F7", "#FB923C", "#0EA5E9"].map(
                  (c, idx) => (
                    <span
                      key={idx}
                      className="h-3 rounded-full"
                      style={{ backgroundColor: c }}
                    />
                  )
                )}
              </div>
              <div className="mt-2 rounded-lg bg-[#F43F5E] px-1.5 py-0.5 text-center text-[10px] font-extrabold text-white">
                🦀 24 MÀU
              </div>
            </motion.div>
          </div>
        </div>

        {/* Thảm cỏ & ảnh thực tế lồng ghép tinh tế ở chân */}
        <div className="relative z-10 flex items-center justify-between gap-3 rounded-2xl bg-white/95 p-3 shadow-lg">
          <div className="flex -space-x-2.5">
            <img
              src="/images/workshop-colorful-clay.jpg"
              alt="Đất nặn nhiều màu Hana Clay"
              className="h-11 w-11 rounded-xl border-2 border-white object-cover shadow"
            />
            <img
              src="/images/workshop-machinery.jpg"
              alt="Xưởng sản xuất Hana Clay"
              className="h-11 w-11 rounded-xl border-2 border-white object-cover shadow"
            />
            <img
              src="/images/product-mat-troi-nho-price.jpg"
              alt="Đất nặn Mặt Trời Nhỏ"
              className="h-11 w-11 rounded-xl border-2 border-white object-cover shadow"
            />
          </div>
          <div className="flex-1 text-left">
            <p className="text-xs font-extrabold text-[#1E1B4B]">
              Xưởng sản xuất thật tại Việt Nam
            </p>
            <p className="text-[11px] font-medium text-muted-foreground">
              Có kiểm định chất lượng · Chứng nhận ISO · VAT
            </p>
          </div>
          <Sparkles className="h-5 w-5 shrink-0 text-[#EC008C]" />
        </div>
      </div>

      {/* Các viên đất nặn cầu vồng trôi nổi trang trí xung quanh */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-4 -left-4 hidden sm:flex h-12 w-12 items-center justify-center rounded-full bg-[#EC008C] text-white font-display font-bold shadow-lg border-4 border-white"
      >
        3+
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-4 -right-3 hidden sm:flex h-14 w-14 items-center justify-center rounded-2xl rotate-12 bg-[#FACC15] text-[#422006] font-display text-xs font-extrabold shadow-lg border-4 border-white"
      >
        ISO
      </motion.div>
    </div>
  );
};
