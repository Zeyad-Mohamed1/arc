export const CONTACT = {
  phone: "201055667266",
  phoneDisplay: "+20 10 55667266",
  tel: "tel:+201055667266",
  waBase: "https://wa.me/201055667266",
  instagram: "https://www.instagram.com/arqinterior941",
  facebook: "https://www.facebook.com/share/1AWawo2wLv/",
  address: "مدينة السادات، المنطقة 11، حي السابع عمارات",
} as const;

export type BeforeImage = {
  src: string;
  w: number;
  h: number;
};

export type GalleryItem = {
  src: string;
  title: string;
  alt: string;
  w: number;
  h: number;
  tag: string;
  desc: string;
  waText: string;
  before?: BeforeImage;
  beforeIsSample?: boolean;
  featured?: boolean;
  specs?: string[];
};

export function waLink(text: string): string {
  return `${CONTACT.waBase}?text=${encodeURIComponent(text)}`;
}

export const gallery: GalleryItem[] = [
  {
    src: "/images/work-1.jpg",
    title: "جناح نوم رئيسي — فيلا",
    alt: "جناح نوم رئيسي بإطلالة على المسبح — تصميم 3D",
    w: 720,
    h: 404,
    tag: "فيلا · غرفة نوم رئيسية",
    desc: "جناح نوم بإحساس فندقي: إضاءة هادية متدرجة، خامات دافئة، وواجهة مفتوحة على المسبح.",
    waText: "أهلاً ARC، عايز تصميم مشابه لـ: جناح نوم رئيسي — فيلا",
    before: { src: "/images/before/before-1.jpg", w: 1200, h: 800 },
    beforeIsSample: true,
    featured: true,
    specs: [
      "إضاءة مخفية في السقف",
      "واجهة زجاج على المسبح",
      "ركن جلوس وطاولة مميزة",
      "خامات خشب ونسيج دافئة",
    ],
  },
  {
    src: "/images/work-2.jpg",
    title: "ريسبشن بقوس مضيء",
    alt: "ريسبشن بقوس مضيء — تصميم 3D",
    w: 400,
    h: 600,
    tag: "ريسبشن",
    desc: "قوس خشب بخطوط طولية وإضاءة خلفية",
    waText: "أهلاً ARC، عايز تصميم مشابه لـ: ريسبشن بقوس مضيء",
    before: { src: "/images/before/before-2.jpg", w: 800, h: 1200 },
    beforeIsSample: true,
  },
  {
    src: "/images/work-3.jpg",
    title: "معيشة دافئة",
    alt: "معيشة دافئة بإضاءة جدارية — تصميم 3D",
    w: 360,
    h: 643,
    tag: "معيشة",
    desc: "إضاءة جدارية وستائر بطول الحائط",
    waText: "أهلاً ARC، عايز تصميم مشابه لـ: معيشة دافئة",
    before: { src: "/images/before/before-3.jpg", w: 900, h: 1200 },
    beforeIsSample: true,
  },
  {
    src: "/images/work-4.jpg",
    title: "مصلّى منزلي",
    alt: "مصلّى منزلي بمحراب مضاء — تصميم 3D",
    w: 339,
    h: 423,
    tag: "مصلّى",
    desc: "محراب مضاء ولوحة خط عربي",
    waText: "أهلاً ARC، عايز تصميم مشابه لـ: مصلّى منزلي",
  },
  {
    src: "/images/work-5.jpg",
    title: "ركن قراءة بقوس خشبي",
    alt: "ركن قراءة بقوس خشبي — تصميم 3D",
    w: 295,
    h: 524,
    tag: "ركن قراءة",
    desc: "باب بقوس محفور ورفوف مكتبة",
    waText: "أهلاً ARC، عايز تصميم مشابه لـ: ركن قراءة بقوس خشبي",
  },
  {
    src: "/images/work-6.jpg",
    title: "مدخل — كونسول ومرآة",
    alt: "مدخل — كونسول ومرآة — تصميم 3D",
    w: 295,
    h: 442,
    tag: "مدخل",
    desc: "مرآة عضوية وكونسول خشب منحوت",
    waText: "أهلاً ARC، عايز تصميم مشابه لـ: مدخل — كونسول ومرآة",
  },
  {
    src: "/images/work-7.jpg",
    title: "غرفة نوم مودرن",
    alt: "غرفة نوم مودرن بإطلالة مدينة — تصميم 3D",
    w: 346,
    h: 615,
    tag: "غرفة نوم",
    desc: "خطوط إضاءة في السقف وإطلالة مدينة",
    waText: "أهلاً ARC، عايز تصميم مشابه لـ: غرفة نوم مودرن",
    before: { src: "/images/before/before-4.jpg", w: 960, h: 1200 },
    beforeIsSample: true,
  },
];

export const areas = [
  "مدينة السادات",
  "الشيخ زايد",
  "السادس من أكتوبر",
  "المعادي",
  "القطامية",
  "زهراء المعادي",
] as const;

export const services = [
  {
    num: "01",
    ar: "التصميم الداخلي",
    en: "Bespoke Interior Design",
    line: "ابتكار فراغات معمارية تعبر عن شخصيتك.",
    icon: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6",
  },
  {
    num: "02",
    ar: "التعديلات المعمارية",
    en: "Architectural Refinement",
    line: "إعادة هيكلة المساحات لتحقيق أفضل توزيع وجمال.",
    icon: "M4 4h16v16H4zM8 8h8M8 12h5M8 16h3M14 14h2v2h-2z",
  },
  {
    num: "03",
    ar: "التشطيبات الفندقية",
    en: "Grand Fit-outs",
    line: "تنفيذ بأعلى خامات الجودة العالمية بدقة المليمتر.",
    icon: "M4 20h16M4 16l3-8h10l3 8M7 12h2M11 12h2M15 12h2M8 8V5h8v3",
  },
  {
    num: "04",
    ar: "الإشراف الهندسي المتكامل",
    en: "Turnkey Management",
    line: "إدارة الموقع لضمان مطابقة التنفيذ للتصميم من المخطط حتى التسليم.",
    icon: "M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z",
  },
] as const;

export const steps = [
  {
    title: "١. معاينة وفهم احتياجك",
    desc: "زيارة الموقع وفهم أسلوب حياتك ومتطلبات المساحة.",
  },
  {
    title: "٢. تصميم واتفاق على نطاق الأعمال والخامات",
    desc: "مخططات وتصورات ثلاثية الأبعاد واختيار الخامات قبل التنفيذ.",
  },
  {
    title: "٣. تنفيذ بإشراف هندسي",
    desc: "تنسيق الفرق والموردين مع متابعة الجودة في الموقع.",
  },
  {
    title: "٤. مراجعة وتسليم",
    desc: "جولة نهائية واستلام المشروع جاهزاً للسكن أو الاستخدام.",
  },
] as const;

export const values = [
  { num: "01", title: "النزاهة", text: "وضوح مطلق في كل مراحل التنفيذ." },
  { num: "02", title: "الإتقان", text: "الشغف بالكمال حتى في أدق التفاصيل غير المرئية." },
  { num: "03", title: "التفرّد", text: "لكل عميل بصمة خاصة، ولا نكرر التصميمات." },
  { num: "04", title: "الالتزام", text: "احترام الوقت والميزانية جزء من رقي الخدمة." },
] as const;

export const faq = [
  {
    q: "هل المعاينة بفلوس/بتحدد السعر؟",
    a: "السعر ونطاق التنفيذ يتحددوا بعد المعاينة والاتفاق على التفاصيل.",
  },
  {
    q: "بتشتغلوا خارج السادات؟",
    a: "نعم في المناطق المذكورة، اكتب منطقتك.",
  },
  {
    q: "تصميم بس ولا تنفيذ كمان؟",
    a: "الاتنين، أو أي خدمة لوحدها.",
  },
  {
    q: "الصور دي تنفيذ؟",
    a: "تصميمات 3D؛ صور التنفيذ بتتضاف لكل مشروع.",
  },
] as const;

export const visionQuote =
  "أن نكون الوجهة الأولى للتصميمات الداخلية الفاخرة في مصر.";

export const founderLine = "م. محمد أشرف الشيخ";
export const founderEn = "Eng. Mohamed Ashraf El-Shaikh";