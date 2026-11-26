import React, { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Palette, RotateCcw, Sparkles } from "lucide-react";
import { CLAY_CRAFT_RECIPES, CLAY_SWATCHES } from "@/data/hanaData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/**
 * Mini-playground cho phụ huynh và bé bấm chọn 3 viên đất nặn cầu vồng
 * để xem gợi ý tác phẩm sáng tạo cùng hiệu ứng confetti vui mắt.
 */
export const InteractiveClayMixer: React.FC = () => {
  const [selected, setSelected] = useState<string[]>(["pink", "yellow", "green"]);

  const toggleColor = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      const next = prev.length >= 3 ? [...prev.slice(1), id] : [...prev, id];
      if (next.length === 3) {
        confetti({
          particleCount: 38,
          spread: 60,
          origin: { y: 0.7 },
          colors: ["#EC008C", "#22C55E", "#FACC15", "#0EA5E9", "#A855F7"],
        });
      }
      return next;
    });
  };

  const activeSwatches = useMemo(
    () => CLAY_SWATCHES.filter((s) => selected.includes(s.id)),
    [selected]
  );

  const matchedRecipe = useMemo(() => {
    const exact = CLAY_CRAFT_RECIPES.find((r) =>
      r.combo.every((c) => selected.includes(c))
    );
    if (exact) return exact;
    const partial = CLAY_CRAFT_RECIPES.reduce(
      (best, recipe) => {
        const score = recipe.combo.filter((c) => selected.includes(c)).length;
        return score > best.score ? { recipe, score } : best;
      },
      { recipe: CLAY_CRAFT_RECIPES[0], score: 0 }
    );
    return partial.recipe;
  }, [selected]);

  return (
    <div className="clay-card relative overflow-hidden p-6 sm:p-8 bg-gradient-to-br from-white via-[#FFF9EC] to-[#FDF2F8]">
      <div className="grid gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">
              <Palette className="h-3.5 w-3.5" />
              Góc Sáng Tạo Cùng Bé
            </Badge>
            <span className="text-xs font-semibold text-muted-foreground">
              Chọn tối đa 3 viên màu để nhận ý tưởng nặn hình
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1B4B]">
            Thử Phối <span className="text-[#EC008C]">Sắc Màu Việt</span> — Biến Trí Tưởng Tượng Thành Tác Phẩm!
          </h3>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {CLAY_SWATCHES.map((swatch) => {
              const isSelected = selected.includes(swatch.id);
              return (
                <motion.button
                  key={swatch.id}
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => toggleColor(swatch.id)}
                  className={`group flex flex-col items-center gap-1.5 rounded-2xl p-2 transition-all border-2 ${
                    isSelected
                      ? "border-[#EC008C] bg-white shadow-md"
                      : "border-transparent bg-white/60 hover:bg-white"
                  }`}
                >
                  <span
                    className="h-10 w-10 rounded-full border-2 border-white shadow-[inset_0_-4px_6px_rgba(0,0,0,0.18),0_4px_10px_rgba(0,0,0,0.12)]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="text-[11px] font-bold text-center leading-tight text-[#1E1B4B] whitespace-nowrap">
                    {swatch.id === "green"
                      ? "Xanh Lá"
                      : swatch.id === "sky"
                        ? "Xanh Biển"
                        : swatch.name.split(" ")[0]}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSelected(["pink", "yellow", "green"])}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại bộ màu Hana
            </Button>
            <span className="text-xs text-muted-foreground">
              Đang chọn: <strong>{activeSwatches.map((s) => s.name).join(" + ")}</strong>
            </span>
          </div>
        </div>

        {/* Thẻ gợi ý tác phẩm */}
        <div className="lg:col-span-5">
          <motion.div
            key={matchedRecipe.title}
            initial={{ opacity: 0.6, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="rounded-3xl border-4 border-white bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {activeSwatches.map((swatch) => (
                  <span
                    key={swatch.id}
                    className="h-7 w-7 rounded-full border-2 border-white shadow"
                    style={{ backgroundColor: swatch.hex }}
                    title={swatch.name}
                  />
                ))}
              </div>
              <Badge variant="secondary">Gợi ý nặn hình</Badge>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFFDF7] border-2 border-[#F5EBD6] text-4xl shadow-inner">
                {matchedRecipe.emoji}
              </div>
              <div>
                <h4 className="font-display text-xl font-extrabold text-[#1E1B4B] flex items-center gap-1.5">
                  {matchedRecipe.title}
                  <Sparkles className="h-4 w-4 text-[#FACC15]" />
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {matchedRecipe.steps}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
