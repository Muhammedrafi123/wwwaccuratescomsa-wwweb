import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

// Higher-Order Component to wrap pages with translation support
export function withTranslation<P extends JSX.IntrinsicAttributes>(
  Component: React.ComponentType<P & { language: string; t: (key: string) => string }>
) {
  // Return a new component that includes language props
  return function WrappedComponent(props: P) {
    // Get language context
    const { language, t } = useLanguage();
    
    // Pass language context to the component
    return <Component {...props} language={language} t={t} />;
  };
}