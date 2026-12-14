import { ru } from "./ru";
import { en } from "./en";
import { fr } from "./fr";

export type Language = "ru" | "en" | "fr";
export type TranslationKey = keyof typeof ru;
export type Translations = Record<TranslationKey, string>;
export const translations: Record<Language, Translations> = { en, ru, fr };
