import type { Locale } from "@/lib/i18n";
import { shared as sharedEn } from "./shared/en";
import { shared as sharedAr } from "./shared/ar";
import { content as ksaEn } from "./ksa/en";
import { content as ksaAr } from "./ksa/ar";
import { content as iraqEn } from "./iraq/en";
import { content as iraqAr } from "./iraq/ar";
import { content as uaeEn } from "./uae/en";
import { content as uaeAr } from "./uae/ar";

export const getShared = (lang: Locale) => (lang === "ar" ? sharedAr : sharedEn);
export const getKsa = (lang: Locale) => (lang === "ar" ? ksaAr : ksaEn);
export const getIraq = (lang: Locale) => (lang === "ar" ? iraqAr : iraqEn);
export const getUae = (lang: Locale) => (lang === "ar" ? uaeAr : uaeEn);
