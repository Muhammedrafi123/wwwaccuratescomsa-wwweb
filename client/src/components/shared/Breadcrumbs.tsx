import React from 'react';
import { Link } from 'wouter';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { TranslatedText } from './TranslationComponents';

interface BreadcrumbItem {
  name: string | React.ReactNode;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const { language } = useLanguage();
  const isRtl = language === 'ar';

  return (
    <nav className="mb-8 px-4" aria-label="Breadcrumb">
      <ol className={`flex items-center space-x-2 ${isRtl ? 'flex-row-reverse space-x-reverse' : ''}`}>
        <li className="flex items-center">
          <Link href="/" className="text-gray-600 hover:text-primary transition-colors">
            <TranslatedText en="Home" ar="الرئيسية" />
          </Link>
        </li>
        
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            <ChevronRight className={`h-4 w-4 text-gray-400 mx-1 ${isRtl ? 'rotate-180' : ''}`} />
            {index === items.length - 1 ? (
              <span className="text-gray-900 font-medium">{item.name}</span>
            ) : (
              <Link href={item.href} className="text-gray-600 hover:text-primary transition-colors">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}