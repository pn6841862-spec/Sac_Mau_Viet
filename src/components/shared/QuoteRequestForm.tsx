import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Check, Copy, MessageCircle, Send } from "lucide-react";
import { BRAND } from "@/data/hanaData";
import { Button } from "@/components/ui/button";

export const QuoteRequestForm: React.FC = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [customerType, setCustomerType] = useState("Đại lý / Cửa hàng sỉ");
  const [productLine, setProductLine] = useState("Đất nặn Mặt Trời Nhỏ (Thùng 154 gói)");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const summaryText = `Chào Hana Clay! Tôi là ${name || "Khách hàng"} (${phone || "SĐT"}), quan tâm nhóm: ${customerType} - Sản phẩm: ${productLine}. Ghi chú: ${note || "Cần báo giá chi tiết & VAT."}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.75 },
      colors: ["#EC008C", "#22C55E", "#FACC15", "#0EA5E9"],
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="clay-card p-6 sm:p-8 space-y-4">
      <div className="space-y-1">
        <h3 className="font-display text-2xl font-extrabold text-[#1E1B4B]">
          Gửi Yêu Cầu Báo Giá Nhanh
        </h3>
        <p className="text-sm text-muted-foreground">
          Tạo sẵn nội dung yêu cầu để gửi qua Messenger/Zalo hoặc gọi trực tiếp {BRAND.phoneDisplay}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-[#1E1B4B]">
            Họ tên / Tên Shop
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="VD: Chị Lan - Nhà sách Hoa Hồng"
            className="w-full rounded-2xl border-2 border-[#F5EBD6] bg-[#FFFDF7] px-4 py-2.5 text-sm outline-none focus:border-[#EC008C]"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-[#1E1B4B]">
            Số điện thoại / Zalo
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09xx xxx xxx"
            className="w-full rounded-2xl border-2 border-[#F5EBD6] bg-[#FFFDF7] px-4 py-2.5 text-sm outline-none focus:border-[#EC008C]"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-[#1E1B4B]">
            Nhu cầu hợp tác
          </label>
          <select
            value={customerType}
            onChange={(e) => setCustomerType(e.target.value)}
            className="w-full rounded-2xl border-2 border-[#F5EBD6] bg-[#FFFDF7] px-4 py-2.5 text-sm outline-none focus:border-[#EC008C]"
          >
            <option>Đại lý / Cửa hàng sỉ</option>
            <option>Gia công thương hiệu riêng (OEM/ODM)</option>
            <option>Trường mầm non / Tiểu học</option>
            <option>Phụ huynh mua lẻ cho bé</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-[#1E1B4B]">
            Dòng sản phẩm quan tâm
          </label>
          <select
            value={productLine}
            onChange={(e) => setProductLine(e.target.value)}
            className="w-full rounded-2xl border-2 border-[#F5EBD6] bg-[#FFFDF7] px-4 py-2.5 text-sm outline-none focus:border-[#EC008C]"
          >
            <option>Đất nặn Mặt Trời Nhỏ (Thùng 154 gói)</option>
            <option>Đất sét tự khô HANA 36 Màu</option>
            <option>Đất sét tự khô HANA 24 Màu</option>
            <option>Đất nặn HANA Khay 12 Màu</option>
            <option>Sản xuất OEM / Số lượng lớn theo yêu cầu</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wide text-[#1E1B4B]">
          Số lượng dự kiến & Ghi chú (VAT, màu sắc, đóng gói)
        </label>
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="VD: Cần báo giá 5 thùng Mặt Trời Nhỏ + xuất hóa đơn VAT..."
          className="w-full rounded-2xl border-2 border-[#F5EBD6] bg-[#FFFDF7] px-4 py-2.5 text-sm outline-none focus:border-[#EC008C]"
        />
      </div>

      <Button type="submit" className="w-full" size="lg">
        <Send className="h-4 w-4" />
        Tạo Phiếu Yêu Cầu Báo Giá
      </Button>

      {submitted && (
        <div className="rounded-2xl border-2 border-[#22C55E]/40 bg-[#22C55E]/10 p-4 space-y-3">
          <p className="text-sm font-bold text-[#15803D]">
            Đã tạo nội dung yêu cầu! Bạn hãy sao chép hoặc mở Messenger để gửi ngay cho Hana Clay:
          </p>
          <p className="rounded-xl bg-white p-3 text-xs leading-relaxed text-[#1E1B4B] border border-[#F5EBD6]">
            {summaryText}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
              {copied ? <Check className="h-4 w-4 text-[#22C55E]" /> : <Copy className="h-4 w-4" />}
              {copied ? "Đã sao chép nội dung" : "Sao chép nội dung"}
            </Button>
            <Button asChild size="sm">
              <a href={BRAND.messengerHref} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" />
                Mở Facebook Messenger
              </a>
            </Button>
          </div>
        </div>
      )}
    </form>
  );
};
