import { Suspense, lazy, ComponentType } from 'react';

interface LazySectionProps {
  component: () => Promise<{ default: ComponentType<any> }>;
  fallback?: React.ReactNode;
  className?: string;
}

export function LazySection({ component, fallback, className }: LazySectionProps) {
  const LazyComponent = lazy(component);
  
  const defaultFallback = (
    <div className={`animate-pulse bg-gray-100 rounded-lg ${className}`} style={{ minHeight: '200px' }}>
      <div className="flex items-center justify-center h-full">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );

  return (
    <Suspense fallback={fallback || defaultFallback}>
      <LazyComponent />
    </Suspense>
  );
}