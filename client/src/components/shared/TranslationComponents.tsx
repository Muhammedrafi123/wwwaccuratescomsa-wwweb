import { useLanguage } from "@/contexts/LanguageContext";

interface TranslationProps {
  en: string;
  ar: string;
}

export function TranslatedText({ en, ar }: TranslationProps) {
  const { language } = useLanguage();
  return <>{language === 'ar' ? ar : en}</>;
}