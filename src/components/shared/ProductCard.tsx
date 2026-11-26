import React from "react";
import { CheckCircle2, Eye, MessageCircle, Sparkles } from "lucide-react";
import { BRAND, ClayProduct } from "@/data/hanaData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const ProductCard: React.FC<{ product: ClayProduct }> = ({ product }) => {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      {/* Header minh họa gói đất nặn đầy màu sắc */}
      <div
        className={`relative h-52 bg-gradient-to-br ${product.bagStyle.bgGradient} p-5 flex items-center justify-between overflow-hidden`}
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/20 blur-xl" />
        <div className="z-10 flex flex-col justify-between h-full">
          <Badge variant={product.badgeVariant} className="w-fit bg-white text-[#1E1B4B]">
            <Sparkles className="h-3.5 w-3.5 text-[#EC008C]" />
            {product.badge}
          </Badge>
          <div>
            <span className="inline-block rounded-xl bg-black/20 px-2.5 py-1 text-xs font-extrabold text-white backdrop-blur-sm">
              {product.ageRange}
            </span>
            <div className="mt-2 flex items-center gap-1.5">
              {product.paletteColors.map((hex, i) => (
                <span
                  key={i}
                  className="h-4 w-4 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bao bì minh họa 3D nhỏ bên phải */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-28 rounded-2xl border-[3px] border-white bg-white/95 p-2.5 shadow-xl rotate-3 transition-transform duration-300 group-hover:rotate-0">
            <div className="text-center font-display text-xs font-extrabold text-[#EC008C]">
              HANA CLAY
            </div>
            <div className="my-1.5 flex items-center justify-center text-3xl">
              {product.bagStyle.mascotEmoji}
            </div>
            <div
              className="rounded-lg px-2 py-0.5 text-center text-[10px] font-extrabold text-white"
              style={{ backgroundColor: product.bagStyle.accentColor }}
            >
              {product.bagStyle.tagText}
            </div>
          </div>
        </div>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#16A34A]">
          <span>{product.colorCount}</span>
          <span className="text-[#EC008C]">{product.priceLabel}</span>
        </div>
        <CardTitle className="text-xl text-[#1E1B4B]">{product.name}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 space-y-3">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {product.shortDesc}
        </p>
        <ul className="space-y-1.5">
          {product.highlights.slice(0, 3).map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs font-medium text-[#1E1B4B]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22C55E]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="gap-2 pt-2">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="flex-1">
              <Eye className="h-4 w-4" />
              Chi tiết
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant={product.badgeVariant}>{product.badge}</Badge>
                <Badge variant="outline">{product.ageRange}</Badge>
              </div>
              <DialogTitle>{product.name}</DialogTitle>
              <DialogDescription>{product.shortDesc}</DialogDescription>
            </DialogHeader>

            <div className="grid gap-5 sm:grid-cols-2 items-center mt-2">
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full rounded-2xl object-cover border-2 border-[#F5EBD6]"
              />
              <div className="space-y-3">
                <p className="text-sm font-extrabold text-[#EC008C]">{product.priceLabel}</p>
                <ul className="space-y-2">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22C55E] mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 flex gap-2">
                  <Button asChild size="sm" className="flex-1">
                    <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
                      <MessageCircle className="h-4 w-4" />
                      Tư vấn ngay
                    </a>
                  </Button>
                  <Button asChild variant="secondary" size="sm">
                    <a href={BRAND.phoneHref}>Gọi {BRAND.phoneDisplay}</a>
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Button asChild size="sm" className="flex-1">
          <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" />
            Đặt ngay
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};
