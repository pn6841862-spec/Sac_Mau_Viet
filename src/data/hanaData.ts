export interface ClayProduct {
  id: string;
  name: string;
  line: "hana" | "mat-troi-nho" | "oem";
  badge: string;
  badgeVariant: "default" | "secondary" | "accent" | "sky" | "purple" | "orange";
  colorCount: string;
  ageRange: string;
  priceLabel: string;
  shortDesc: string;
  highlights: string[];
  paletteColors: string[];
  image: string;
  bagStyle: {
    bgGradient: string;
    accentColor: string;
    mascotEmoji: string;
    tagText: string;
  };
}

export interface WholesaleTier {
  tier: string;
  quantity: string;
  unitPrice: string;
  note: string;
  highlight?: boolean;
}

export interface ClayColorSwatch {
  id: string;
  name: string;
  hex: string;
  mood: string;
}

export const BRAND = {
  name: "Hana Clay",
  fullName: "Hana Clay - Sắc màu Việt, sáng tạo Việt",
  slogan: "Đất Nặn Việt – An Toàn Thật Sự",
  subSlogan: "Sản xuất 100% tại Việt Nam • An toàn cho bé từ 3+",
  phoneDisplay: "097 821 29 62",
  phoneHref: "tel:0978212962",
  zaloHref: "https://zalo.me/0978212962",
  facebookHref: "https://www.facebook.com/profile.php?id=61591041894434",
  messengerHref: "https://m.me/61591041894434",
  followers: "530+ người theo dõi",
  category: "Cửa hàng đồ chơi & Nhà sản xuất đất nặn Việt Nam",
};

export const TRUST_MARQUEE_ITEMS = [
  { text: "100% Sản Xuất Tại Việt Nam", color: "#EC008C" },
  { text: "An Toàn Cho Bé Từ 3+", color: "#22C55E" },
  { text: "Có Giấy Kiểm Định Chất Lượng", color: "#0EA5E9" },
  { text: "Chứng Nhận ISO Minh Bạch", color: "#A855F7" },
  { text: "Không Mùi Khó Chịu · Ít Dính Tay", color: "#FB923C" },
  { text: "Xuất Hóa Đơn VAT Đầy Đủ", color: "#EAB308" },
  { text: "Nhận Gia Công OEM / ODM", color: "#F43F5E" },
];

export const CLAY_SWATCHES: ClayColorSwatch[] = [
  { id: "pink", name: "Hồng Hoa Sen", hex: "#EC008C", mood: "Nổi bật & ngọt ngào" },
  { id: "yellow", name: "Vàng Nắng Mai", hex: "#FACC15", mood: "Rực rỡ & ấm áp" },
  { id: "green", name: "Xanh Lá Non", hex: "#22C55E", mood: "Tươi mát thiên nhiên" },
  { id: "sky", name: "Xanh Biển Trời", hex: "#0EA5E9", mood: "Sáng tạo vô tận" },
  { id: "orange", name: "Cam Cà Rốt", hex: "#FB923C", mood: "Năng động vui nhộn" },
  { id: "purple", name: "Tím Oải Hương", hex: "#A855F7", mood: "Mộng mơ cổ tích" },
  { id: "red", name: "Đỏ San Hô", hex: "#F43F5E", mood: "Ấn tượng & sống động" },
  { id: "white", name: "Trắng Bông Gòn", hex: "#F8FAFC", mood: "Pha pastel cực xinh" },
];

export const CLAY_CRAFT_RECIPES = [
  {
    combo: ["pink", "yellow", "green"],
    title: "Bông Hoa Mặt Trời HANA",
    steps: "Vo tròn nhân vàng, nặn 5 cánh hồng rực và gắn lá xanh tươi cho góc học tập.",
    emoji: "🌸",
  },
  {
    combo: ["orange", "white", "pink"],
    title: "Chú Hổ Con Năng Động",
    steps: "Nặn thân cam tròn mập, điểm vằn trắng và đôi má hồng đáng yêu.",
    emoji: "🐯",
  },
  {
    combo: ["red", "yellow", "green"],
    title: "Chú Bọ Cánh Cam & Dâu Tây Đỏ",
    steps: "Nặn quả dâu đỏ mọng điểm hạt vàng nhỏ xíu cùng đài lá xanh non cực dễ thương.",
    emoji: "🍓",
  },
  {
    combo: ["red", "yellow", "sky"],
    title: "Chú Cua Biển Vui Nhộn",
    steps: "Tạo mai cua đỏ rực, đôi càng to khỏe và đặt trên nền sóng xanh biển.",
    emoji: "🦀",
  },
  {
    combo: ["green", "yellow", "white"],
    title: "Linh Vật Ngôi Sao Xanh",
    steps: "Nặn khối tròn xanh lá mỉm cười kèm bóng bay ngôi sao vàng óng.",
    emoji: "⭐",
  },
  {
    combo: ["purple", "pink", "sky"],
    title: "Lâu Đài Cầu Vồng Cổ Tích",
    steps: "Kết hợp tháp tím mộng mơ, mái hồng và cửa sổ xanh trời cực bắt mắt.",
    emoji: "🏰",
  },
];

export const PRODUCTS: ClayProduct[] = [
  {
    id: "hana-36",
    name: "Đất Sét Tự Khô HANA 36 Màu",
    line: "hana",
    badge: "Bán Chạy Nhất",
    badgeVariant: "default",
    colorCount: "36 màu",
    ageRange: "Bé 3+ tuổi",
    priceLabel: "Liên hệ sỉ & lẻ",
    shortDesc:
      "Túi đại 36 gói màu rực rỡ nhất dòng HANA, đi kèm bộ dụng cụ tạo hình giúp bé thỏa sức sáng tạo lâu đài, con vật và thế giới thu nhỏ.",
    highlights: [
      "36 sắc màu tươi sáng, chuẩn sắc độ dễ phối",
      "Chất đất siêu nhẹ, mềm mịn, hạn chế dính tay",
      "Tự khô tự nhiên trong không khí, không cần nung",
      "An toàn cho da bé, không mùi hắc khó chịu",
    ],
    paletteColors: ["#EC008C", "#22C55E", "#FACC15", "#0EA5E9", "#FB923C", "#A855F7"],
    image: "/images/workshop-colorful-clay.jpg",
    bagStyle: {
      bgGradient: "from-[#22C55E] via-[#4ADE80] to-[#16A34A]",
      accentColor: "#FB923C",
      mascotEmoji: "🐯",
      tagText: "36 MÀU",
    },
  },
  {
    id: "hana-24",
    name: "Đất Sét Tự Khô HANA 24 Màu",
    line: "hana",
    badge: "Phổ Biến",
    badgeVariant: "sky",
    colorCount: "24 màu",
    ageRange: "Bé 3+ tuổi",
    priceLabel: "Liên hệ sỉ & lẻ",
    shortDesc:
      "Lựa chọn cân bằng hoàn hảo cho bé tập nặn tại nhà hoặc làm quà tặng sinh nhật, gồm 24 gói màu tách biệt sạch sẽ.",
    highlights: [
      "24 màu rực rỡ đóng gói zip/túi gọn gàng",
      "Tặng kèm dao nhựa tạo hình an toàn cho bé",
      "Giúp rèn luyện sự khéo léo và tư duy màu sắc",
      "Sản xuất 100% tại xưởng Hana Clay Việt Nam",
    ],
    paletteColors: ["#0EA5E9", "#EC008C", "#FACC15", "#22C55E", "#F43F5E"],
    image: "/images/workshop-purple-bins.jpg",
    bagStyle: {
      bgGradient: "from-[#0EA5E9] via-[#38BDF8] to-[#0284C7]",
      accentColor: "#F43F5E",
      mascotEmoji: "🦀",
      tagText: "24 MÀU",
    },
  },
  {
    id: "hana-12",
    name: "Đất Nặn Tự Khô HANA Khay 12 Màu",
    line: "hana",
    badge: "Cho Bé Tập Nặn",
    badgeVariant: "secondary",
    colorCount: "12 màu",
    ageRange: "Bé 3+ & Mầm non",
    priceLabel: "Giá tốt cho trường học",
    shortDesc:
      "Khay 12 thỏi màu cơ bản thiết kế vừa tay bé, tiện lợi cho giờ học thủ công mầm non, tiểu học và mang theo khi đi chơi.",
    highlights: [
      "12 màu cơ bản dễ pha trộn ra hàng chục màu mới",
      "Khay đựng chắc chắn, bảo quản dễ sau khi chơi",
      "Đạt chuẩn kiểm định an toàn đồ chơi trẻ em",
      "Phù hợp đơn đặt hàng trường học & sự kiện",
    ],
    paletteColors: ["#F43F5E", "#FB923C", "#FACC15", "#22C55E", "#0EA5E9", "#A855F7"],
    image: "/images/workshop-lime-clay.jpg",
    bagStyle: {
      bgGradient: "from-[#A855F7] via-[#C084FC] to-[#7E22CE]",
      accentColor: "#FACC15",
      mascotEmoji: "🌈",
      tagText: "12 MÀU",
    },
  },
  {
    id: "mat-troi-nho",
    name: "Đất Nặn Tự Khô Mặt Trời Nhỏ",
    line: "mat-troi-nho",
    badge: "Giá Sỉ Siêu Tốt",
    badgeVariant: "orange",
    colorCount: "Nhiều màu",
    ageRange: "Bé 3+ tuổi",
    priceLabel: "Từ 6.100đ / gói (Đại lý)",
    shortDesc:
      "Dòng đất nặn tự khô Mặt Trời Nhỏ đóng gói nhỏ xinh bắt mắt, cực kỳ được ưa chuộng tại các nhà sách, cửa hàng đồ chơi và đại lý sỉ.",
    highlights: [
      "Màu sắc tươi sáng, bắt mắt, thu hút bé ngay từ ánh nhìn đầu",
      "Chất đất mềm mại, hạn chế dính tay, không mùi khó chịu",
      "Có giấy kiểm định chất lượng & xuất hóa đơn VAT",
      "Chiết khấu hấp dẫn theo mốc 30 cái, 1 thùng & 20 thùng",
    ],
    paletteColors: ["#FB923C", "#EC008C", "#FACC15", "#22C55E", "#0EA5E9"],
    image: "/images/product-mat-troi-nho-price.jpg",
    bagStyle: {
      bgGradient: "from-[#FB923C] via-[#FBBF24] to-[#EA580C]",
      accentColor: "#EC008C",
      mascotEmoji: "☀️",
      tagText: "MẶT TRỜI NHỎ",
    },
  },
  {
    id: "oem-custom",
    name: "Sản Xuất Sỉ & Gia Công OEM/ODM",
    line: "oem",
    badge: "Đối Tác B2B",
    badgeVariant: "purple",
    colorCount: "Tùy chỉnh",
    ageRange: "Theo yêu cầu",
    priceLabel: "Báo giá theo sản lượng",
    shortDesc:
      "Hana Clay trực tiếp sản xuất đất nặn số lượng lớn theo yêu cầu: tùy chọn bảng màu, trọng lượng, đóng gói bao bì thương hiệu riêng.",
    highlights: [
      "Sản xuất trực tiếp tại xưởng Việt Nam — không qua trung gian",
      "Năng lực sản xuất lớn, giao hàng đúng tiến độ cam kết",
      "Hỗ trợ đóng gói thương hiệu riêng (OEM/ODM)",
      "Đầy đủ chứng nhận ISO, giấy kiểm định & hóa đơn VAT",
    ],
    paletteColors: ["#EC008C", "#0EA5E9", "#22C55E", "#FACC15"],
    image: "/images/workshop-machinery.jpg",
    bagStyle: {
      bgGradient: "from-[#EC008C] via-[#F43F5E] to-[#BE185D]",
      accentColor: "#22C55E",
      mascotEmoji: "🏭",
      tagText: "OEM / ODM",
    },
  },
];

export const WHOLESALE_TIERS: WholesaleTier[] = [
  {
    tier: "Khởi Nghiệp / Shop Nhỏ",
    quantity: "Từ 30 cái",
    unitPrice: "7.500đ / cái",
    note: "Phù hợp cửa hàng văn phòng phẩm, shop đồ chơi thử nghiệm bán chạy.",
  },
  {
    tier: "Thùng Tiêu Chuẩn",
    quantity: "1 Thùng (154 gói)",
    unitPrice: "6.500đ / gói",
    note: "Tối ưu chi phí nhập hàng, đầy đủ chứng từ kiểm định chất lượng & VAT.",
    highlight: true,
  },
  {
    tier: "Đại Lý Phân Phối",
    quantity: "Từ 20 Thùng",
    unitPrice: "6.100đ / gói",
    note: "Mức giá tận xưởng tốt nhất, ưu tiên lịch sản xuất & hỗ trợ đại lý.",
  },
];

export const PRODUCTION_STEPS = [
  {
    step: "01",
    title: "Kiểm Soát Nguyên Liệu Đầu Vào",
    desc: "Tuyển chọn nguyên liệu an toàn cho da trẻ em, không mùi khó chịu, màu sắc không độc hại trước khi đưa vào phối trộn.",
    color: "#EC008C",
    image: "/images/workshop-white-clay-mix.jpg",
  },
  {
    step: "02",
    title: "Máy Móc Hiện Đại & Khép Kín",
    desc: "Toàn bộ dây chuyền trộn, tạo màu và chia gói vận hành khép kín ngay tại xưởng Việt Nam để giữ chất đất mềm mịn đồng nhất.",
    color: "#0EA5E9",
    image: "/images/workshop-machinery.jpg",
  },
  {
    step: "03",
    title: "Kiểm Định Chất Lượng Từng Công Đoạn",
    desc: "Không thỏa hiệp với sức khỏe của bé — từng lô sản xuất đều được kiểm tra độ mềm, độ an toàn màu và chứng nhận kiểm định minh bạch.",
    color: "#22C55E",
    image: "/images/workshop-purple-bins.jpg",
  },
  {
    step: "04",
    title: "Đóng Gói Cẩn Thận & Giao Đúng Hẹn",
    desc: "Phân loại khay/túi sạch đẹp bởi đội ngũ xưởng lành nghề, xuất hóa đơn VAT và giao nhanh tới ba mẹ, nhà sách & đại lý toàn quốc.",
    color: "#FB923C",
    image: "/images/workshop-packing-staff.jpg",
  },
];

export const GALLERY_PHOTOS = [
  {
    src: "/images/workshop-colorful-clay.jpg",
    title: "Thành phẩm đa sắc màu rực rỡ",
    category: "Sản phẩm",
  },
  {
    src: "/images/workshop-machinery.jpg",
    title: "Dây chuyền máy móc khép kín",
    category: "Xưởng sản xuất",
  },
  {
    src: "/images/workshop-packing-staff.jpg",
    title: "Đóng gói tỉ mỉ tại xưởng Việt",
    category: "Đóng gói",
  },
  {
    src: "/images/workshop-white-clay-mix.jpg",
    title: "Phối trộn nguyên liệu tinh khiết",
    category: "Nguyên liệu",
  },
  {
    src: "/images/workshop-purple-bins.jpg",
    title: "Phân loại lô đất màu tím pastel",
    category: "Sản phẩm",
  },
  {
    src: "/images/workshop-lime-clay.jpg",
    title: "Lô đất màu xanh chanh tươi sáng",
    category: "Sản phẩm",
  },
  {
    src: "/images/workshop-blue-crates.jpg",
    title: "Kho thành phẩm sẵn sàng giao sỉ",
    category: "Kho bãi",
  },
  {
    src: "/images/product-mat-troi-nho-scale.jpg",
    title: "Kiểm tra kích thước & quy cách chuẩn",
    category: "Kiểm định",
  },
  {
    src: "/images/product-mat-troi-nho-price.jpg",
    title: "Đất nặn Mặt Trời Nhỏ có VAT & Kiểm định",
    category: "Sản phẩm",
  },
];

export const FAQS = [
  {
    q: "Đất nặn Hana Clay sản xuất ở đâu? Có an toàn cho bé không?",
    a: "Hana Clay được sản xuất 100% trực tiếp tại xưởng ở Việt Nam, không nhập khẩu trôi nổi hay qua trung gian. Sản phẩm có giấy kiểm định chất lượng an toàn cho da trẻ em (từ 3 tuổi trở lên), màu sắc không độc hại và không có mùi hắc khó chịu.",
  },
  {
    q: "Đất sét tự khô khác gì đất nặn dầu truyền thống?",
    a: "Đất sét tự khô Hana siêu nhẹ, mềm mịn, rất ít dính tay và không gây nhờn dầu. Sau khi bé nặn thành bông hoa hay con vật, chỉ cần để ngoài không khí là tác phẩm tự khô giữ dáng bền đẹp mà không cần nung.",
  },
  {
    q: "Bé chơi xong phần đất còn dư bảo quản thế nào?",
    a: "Ba mẹ chỉ cần cho phần đất chưa dùng vào túi zip hoặc hộp đậy kín nắp để tránh tiếp xúc không khí, đất sẽ giữ được độ mềm dẻo cho những lần chơi tiếp theo.",
  },
  {
    q: "Shop, trường học hoặc doanh nghiệp muốn nhập sỉ / đặt OEM cần số lượng bao nhiêu?",
    a: "Hana Clay hỗ trợ linh hoạt từ đơn nhỏ 30 gói (dòng Mặt Trời Nhỏ) đến thùng 154 gói, đại lý 20 thùng và các đơn gia công thương hiệu riêng (OEM/ODM) số lượng lớn, có đầy đủ chứng nhận ISO và hóa đơn VAT.",
  },
  {
    q: "Làm sao để xem giấy kiểm định hoặc đặt hàng nhanh nhất?",
    a: "Bạn có thể nhấn nút xem giấy kiểm định ngay tại mục 'Xưởng & Kiểm định', hoặc gọi/nhắn Zalo hotline 097 821 29 62 và Facebook Messenger Hana Clay để được tư vấn và báo giá trong vài phút.",
  },
];
