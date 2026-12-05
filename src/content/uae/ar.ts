import { pending, type UaeContent } from "../types";
import { images } from "@/components/assets/images";

/** UAE — Arabic. Translated for this build; see docs/translation-review.md. */
export const content: UaeContent = {
  name: "أبافكو الإمارات",
  tagline: "الإمارات العربية المتحدة",
  meta: {
    home: {
      title: "الإمارات العربية المتحدة",
      description: "أبافكو في الإمارات العربية المتحدة. بيانات الشركة لهذه المنطقة قيد الإعداد.",
    },
    about: {
      title: "نبذة عن أبافكو الإمارات",
      description: "نبذة عن حضور أبافكو في الإمارات العربية المتحدة.",
    },
    services: {
      title: "الخدمات — الإمارات",
      description: "الخدمات التي تقدمها أبافكو في الإمارات العربية المتحدة.",
    },
    contact: {
      title: "تواصل معنا — الإمارات",
      description: "تواصل مع أبافكو في الإمارات العربية المتحدة.",
    },
  },
  nav: [
    { href: "", label: "الرئيسية" },
    { href: "/about", label: "من نحن" },
    { href: "/services", label: "الخدمات" },
    { href: "/contact", label: "تواصل معنا" },
  ],
  hero: {
    kicker: "الإمارات العربية المتحدة",
    title: "أبافكو في الإمارات.",
    body: "هذا الموقع الإقليمي قيد الإعداد. ستُنشر بيانات الشركة وخدماتها ووسائل التواصل في الإمارات بعد تأكيدها.",
    image: { src: images.uae.heroPort.src, alt: "ميناء حاويات برافعات جسرية عند الغسق وأفق مدينة في الخلفية" },
  },
  about: {
    intro: {
      kicker: "نبذة عن أبافكو الإمارات",
      title: "حضورنا في الإمارات.",
      body: pending("نبذة عن الشركة في الإمارات"),
    },
    image: { src: images.uae.freeZone.src, alt: "منظر جوي لمنطقة صناعية ولوجستية ساحلية عند الغروب" },
    facts: [
      { value: pending("الكيان القانوني / الترخيص"), label: "الكيان" },
      { value: pending("الإمارة وعنوان المكتب"), label: "المكتب" },
      { value: pending("سنة التأسيس"), label: "التأسيس" },
      { value: pending("القطاعات الرئيسية"), label: "القطاعات" },
    ],
  },
  services: {
    intro: {
      kicker: "الخدمات",
      title: "خطوط الخدمة في الإمارات.",
      body: pending("قائمة الخدمات المقدمة في الإمارات"),
    },
    image: { src: images.uae.warehouse.src, alt: "داخل مستودع لوجستي برفوف عالية ورافعة شوكية" },
    items: [
      { id: "s1", title: "خط الخدمة 01", summary: pending("اسم الخدمة ووصفها") },
      { id: "s2", title: "خط الخدمة 02", summary: pending("اسم الخدمة ووصفها") },
      { id: "s3", title: "خط الخدمة 03", summary: pending("اسم الخدمة ووصفها") },
    ],
  },
  contactIntro: {
    kicker: "تواصل معنا",
    title: "ابقَ على تواصل.",
    body: "بيانات التواصل في الإمارات بانتظار التأكيد. يمكنك حاليًا التواصل مع أبافكو عبر البريد الإلكتروني العام أدناه.",
  },
  contact: {
    location: pending("عنوان مكتب الإمارات"),
    email: "info@abaf.co",
    phones: [pending("رقم هاتف الإمارات")],
  },
  footerNote: "أبافكو في الإمارات العربية المتحدة.",
};
