import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Factory,
  FileCheck2,
  HeartHandshake,
  MessageCircle,
  Package,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND, GALLERY_PHOTOS, PRODUCTION_STEPS, PRODUCTS } from "@/data/hanaData";
import { HeroClayVisual } from "@/components/brand/HeroClayVisual";
import { TrustMarquee } from "@/components/shared/TrustMarquee";
import { ProductCard } from "@/components/shared/ProductCard";
import { InteractiveClayMixer } from "@/components/shared/InteractiveClayMixer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "An Toàn Cho Da Bé 3+",
    desc: "Kiểm định nghiêm ngặt thành phần nguyên liệu & màu sắc không độc hại.",
    color: "#22C55E",
  },
  {
    icon: Sparkles,
    title: "Mềm Mịn, Ít Dính Tay",
    desc: "Chất đất dẻo nhẹ, không mùi khó chịu, giúp bé nặn hoa và con vật dễ dàng.",
    color: "#EC008C",
  },
  {
    icon: Factory,
    title: "100% Xưởng Việt Nam",
    desc: "Không nhập khẩu, không qua trung gian. Tự làm từ A đến Z tại Việt Nam.",
    color: "#0EA5E9",
  },
  {
    icon: FileCheck2,
    title: "ISO & Hóa Đơn VAT",
    desc: "Giấy tờ kiểm định minh bạch, chứng nhận ISO, hỗ trợ đầy đủ cho đại lý & trường học.",
    color: "#FB923C",
  },
];

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden py-10 sm:py-16 lg:py-20">
        <div className="container grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">🇻🇳 100% Sản Xuất Tại Việt Nam</Badge>
              <Badge variant="secondary">An toàn cho bé 3+</Badge>
              <Badge variant="accent">Chứng nhận ISO · Có VAT</Badge>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.14] text-[#1E1B4B]">
              Đất Nặn Việt –{" "}
              <span className="bg-[linear-gradient(90deg,#EC008C,#F43F5E,#16A34A)] bg-clip-text text-transparent">
                An Toàn Thật Sự
              </span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl">
              Chào mừng bạn đến với <strong>{BRAND.fullName}</strong>. Mỗi hộp đất nặn
              tự khô mở ra cả thế giới sắc màu tươi sáng, mềm mịn hạn chế dính tay,
              được sản xuất trực tiếp tại Việt Nam với giấy kiểm định chất lượng minh bạch.
            </p>

            <div className="grid grid-cols-2 gap-2.5 max-w-lg text-sm font-semibold text-[#1E1B4B]">
              {[
                "Màu sắc tươi sáng, bắt mắt",
                "Không mùi khó chịu",
                "Không qua trung gian",
                "Nhận sỉ & OEM/ODM",
              ].map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22C55E]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="lg">
                <Link to="/san-pham">
                  <Package className="h-5 w-5" />
                  Khám Phá Sản Phẩm
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link to="/hop-tac-si">
                  <HeartHandshake className="h-5 w-5" />
                  Nhận Báo Giá Sỉ / OEM
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5 text-[#EC008C]" />
                  Nhắn Messenger
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <HeroClayVisual />
          </motion.div>
        </div>
      </section>

      {/* 2. MARQUEE CHỨNG NHẬN */}
      <TrustMarquee />

      {/* 3. 4 GIÁ TRỊ CỐT LÕI */}
      <section className="py-14 sm:py-16">
        <div className="container">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="clay-card p-6 space-y-3"
              >
                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md"
                  style={{ backgroundColor: item.color }}
                >
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#1E1B4B]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SẢN PHẨM CHỦ LỰC (SHADCN TABS) */}
      <section className="py-10 sm:py-14">
        <div className="container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Badge variant="sky">Bộ Sưu Tập Đa Sắc Màu</Badge>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1B4B]">
                Sản Phẩm Nổi Bật Của <span className="text-[#EC008C]">Hana Clay</span>
              </h2>
              <p className="text-muted-foreground">
                Từ các bộ đất sét tự khô HANA 12–36 màu cho bé đến dòng Mặt Trời Nhỏ giá sỉ tối ưu cho đại lý.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/san-pham">
                Xem tất cả sản phẩm
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">Tất cả dòng sản phẩm</TabsTrigger>
              <TabsTrigger value="hana">Đất Sét Tự Khô HANA</TabsTrigger>
              <TabsTrigger value="other">Mặt Trời Nhỏ & OEM</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {PRODUCTS.slice(0, 3).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="hana">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {PRODUCTS.filter((p) => p.line === "hana").map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="other">
              <div className="grid gap-6 md:grid-cols-2">
                {PRODUCTS.filter((p) => p.line !== "hana").map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* 5. GÓC SÁNG TẠO TƯƠNG TÁC */}
      <section className="py-10 sm:py-14">
        <div className="container">
          <InteractiveClayMixer />
        </div>
      </section>

      {/* 6. QUY TRÌNH TỪ XƯỞNG ĐẾN TAY BÉ (BENTO PREVIEW) */}
      <section className="py-12 sm:py-16">
        <div className="container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Badge variant="secondary">Hậu Trường Sản Xuất</Badge>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1B4B]">
                Hành Trình <span className="text-[#22C55E]">Từ Xưởng Sản Xuất</span> Đến Tay Bé
              </h2>
              <p className="text-muted-foreground">
                Không chỉ là lời hứa — Hana Clay minh bạch toàn bộ quy trình khép kín và giấy kiểm định chất lượng.
              </p>
            </div>
            <Button asChild variant="secondary">
              <Link to="/kiem-dinh">
                <Award className="h-4 w-4" />
                Xem Hồ Sơ Kiểm Định & Ảnh Xưởng
              </Link>
            </Button>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PRODUCTION_STEPS.map((step) => (
              <div key={step.step} className="clay-card overflow-hidden flex flex-col">
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span
                    className="absolute top-3 left-3 rounded-full px-3 py-1 font-display text-sm font-extrabold text-white shadow"
                    style={{ backgroundColor: step.color }}
                  >
                    Bước {step.step}
                  </span>
                </div>
                <div className="p-5 space-y-2 flex-1">
                  <h3 className="font-display text-lg font-extrabold text-[#1E1B4B]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BANNER ĐỐI TÁC SỈ & OEM + HÌNH ẢNH THỰC TẾ */}
      <section className="py-10 sm:py-14">
        <div className="container">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-r from-[#EC008C] via-[#F43F5E] to-[#FB923C] p-8 sm:p-12 text-white shadow-2xl">
            <div className="grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <Badge className="bg-white text-[#EC008C]">
                  Đối Tác Sản Xuất Số Lượng Lớn
                </Badge>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                  Cần Nhập Sỉ Hoặc Gia Công Đất Nặn Thương Hiệu Riêng (OEM/ODM)?
                </h2>
                <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                  Màu sắc & số lượng linh hoạt • Giá tận xưởng (từ 6.100đ/gói cho đại lý 20 thùng) •
                  Có giấy kiểm định chất lượng, chứng nhận ISO & xuất hóa đơn VAT.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild variant="accent" size="lg">
                    <Link to="/hop-tac-si">
                      Xem Bảng Giá Sỉ & Gửi Yêu Cầu
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white bg-white/15 text-white hover:bg-white hover:text-[#EC008C]"
                  >
                    <a href={BRAND.phoneHref}>Hotline: {BRAND.phoneDisplay}</a>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
                {GALLERY_PHOTOS.slice(0, 6).map((photo, i) => (
                  <img
                    key={i}
                    src={photo.src}
                    alt={photo.title}
                    className="h-24 w-full rounded-2xl border-2 border-white/80 object-cover shadow-md"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
