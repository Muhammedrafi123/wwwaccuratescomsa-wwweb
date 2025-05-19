import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface TranslatedTextProps {
  en: string;
  ar: string;
}

export function TranslatedText({ en, ar }: TranslatedTextProps) {
  const { language } = useLanguage();
  return <>{language === 'ar' ? ar : en}</>;
}