import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Info, MessageCircle, Package, Sparkles } from "lucide-react";
import { BRAND, PRODUCTS } from "@/data/hanaData";
import { ProductCard } from "@/components/shared/ProductCard";
import { InteractiveClayMixer } from "@/components/shared/InteractiveClayMixer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const FILTERS = [
  { id: "all", label: "Tất cả (5)" },
  { id: "hana", label: "Đất Sét Tự Khô HANA" },
  { id: "mat-troi-nho", label: "Đất Nặn Mặt Trời Nhỏ" },
  { id: "oem", label: "Gia Công Sỉ & OEM" },
] as const;

export const ProductsPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");

  const visibleProducts =
    filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.line === filter);

  return (
    <div className="py-10 sm:py-14 space-y-14">
      <div className="container space-y-8">
        {/* Header trang Sản phẩm */}
        <div className="clay-card p-7 sm:p-10 bg-gradient-to-br from-white via-[#FFF9EC] to-[#FDF2F8]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <Badge variant="default">
                <Package className="h-3.5 w-3.5" />
                Danh Mục Sản Phẩm Chính Thức
              </Badge>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E1B4B]">
                Thế Giới <span className="text-[#EC008C]">Đất Nặn Tự Khô</span> Hana Clay
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Tất cả sản phẩm đều được sản xuất 100% tại Việt Nam với chất đất mềm mịn,
                màu sắc rực rỡ, hạn chế dính tay và đạt kiểm định an toàn cho bé từ 3+ tuổi.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button asChild size="lg">
                <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Đặt Hàng Qua Messenger
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/hop-tac-si">Bảng Giá Sỉ</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Bộ lọc sản phẩm */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all border-2 ${
                filter === f.id
                  ? "border-[#EC008C] bg-[#EC008C] text-white shadow-md"
                  : "border-[#F5EBD6] bg-white text-[#1E1B4B] hover:border-[#EC008C]/40"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Lưới sản phẩm */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mẹo bảo quản & Hướng dẫn sử dụng cho ba mẹ */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 clay-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                <Info className="h-3.5 w-3.5" />
                Mẹo Nhỏ Cho Ba Mẹ
              </Badge>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1B4B]">
              Hướng Dẫn Chơi & Bảo Quản Đất Nặn Tự Khô
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  title: "1. Nhào nhẹ trước khi nặn",
                  desc: "Lấy lượng đất vừa đủ, nhào nhẹ 5–10 giây để đất đạt độ dẻo mịn lý tưởng.",
                },
                {
                  title: "2. Pha màu cực kỳ đơn giản",
                  desc: "Bé có thể trộn 2–3 màu với nhau (ví dụ Trắng + Hồng = Hồng Pastel) để tạo màu mới.",
                },
                {
                  title: "3. Tự khô sau 12–24 giờ",
                  desc: "Tác phẩm hoàn thiện đặt nơi thoáng mát sẽ tự khô cứng nhẹ mà không cần lò nung.",
                },
                {
                  title: "4. Đậy kín phần đất còn dư",
                  desc: "Cho phần đất chưa dùng vào túi zip/hộp kín để giữ ẩm mềm cho lần chơi sau.",
                },
              ].map((tip) => (
                <div
                  key={tip.title}
                  className="rounded-2xl border border-[#F5EBD6] bg-[#FFFDF7] p-4 space-y-1"
                >
                  <p className="font-display font-bold text-[#EC008C]">{tip.title}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{tip.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 clay-card p-6 sm:p-8 bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <Badge className="bg-white text-[#15803D]">
                <Sparkles className="h-3.5 w-3.5" />
                Cam Kết Chất Lượng
              </Badge>
              <h3 className="font-display text-2xl font-extrabold">
                Chất Lượng Không Thua Hàng Ngoại — Tự Hào Hàng Việt
              </h3>
              <ul className="space-y-2 text-sm text-white/95">
                {[
                  "Không mùi hắc hóa chất",
                  "Không bám dính bẩn tay bé",
                  "Giấy kiểm định an toàn minh bạch",
                  "Đủ chứng nhận ISO & hóa đơn VAT",
                ].map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FACC15]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button asChild variant="accent" className="w-full">
              <Link to="/kiem-dinh">Xem Quy Trình & Kiểm Định</Link>
            </Button>
          </div>
        </div>

        <InteractiveClayMixer />
      </div>
    </div>
  );
};
