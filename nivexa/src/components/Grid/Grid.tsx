import React from 'react';

export interface GridProps {
  children: React.ReactNode;
  cols?: {
    default?: number;
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    '2xl'?: number;
  };
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Grid: React.FC<GridProps> = ({
  children,
  cols = { default: 1, md: 2, lg: 3 },
  gap = 'md',
  className = '',
}) => {
  const gapClasses = {
    none: 'gap-0',
    sm: 'gap-2 sm:gap-3',
    md: 'gap-3 sm:gap-4 lg:gap-6',
    lg: 'gap-4 sm:gap-6 lg:gap-8',
    xl: 'gap-6 sm:gap-8 lg:gap-10',
  };

  // Build responsive grid classes
  const gridClasses = [];
  
  // Default columns
  if (cols.default) {
    gridClasses.push(`grid-cols-${cols.default}`);
  }
  
  // Responsive columns
  if (cols.xs) gridClasses.push(`xs:grid-cols-${cols.xs}`);
  if (cols.sm) gridClasses.push(`sm:grid-cols-${cols.sm}`);
  if (cols.md) gridClasses.push(`md:grid-cols-${cols.md}`);
  if (cols.lg) gridClasses.push(`lg:grid-cols-${cols.lg}`);
  if (cols.xl) gridClasses.push(`xl:grid-cols-${cols.xl}`);
  if (cols['2xl']) gridClasses.push(`2xl:grid-cols-${cols['2xl']}`);

  return (
    <div className={`grid ${gridClasses.join(' ')} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
};

export interface GridItemProps {
  children: React.ReactNode;
  span?: {
    default?: number;
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    '2xl'?: number;
  };
  className?: string;
}

export const GridItem: React.FC<GridItemProps> = ({
  children,
  span = { default: 1 },
  className = '',
}) => {
  const spanClasses = [];
  
  // Default span
  if (span.default) {
    spanClasses.push(`col-span-${span.default}`);
  }
  
  // Responsive span
  if (span.xs) spanClasses.push(`xs:col-span-${span.xs}`);
  if (span.sm) spanClasses.push(`sm:col-span-${span.sm}`);
  if (span.md) spanClasses.push(`md:col-span-${span.md}`);
  if (span.lg) spanClasses.push(`lg:col-span-${span.lg}`);
  if (span.xl) spanClasses.push(`xl:col-span-${span.xl}`);
  if (span['2xl']) spanClasses.push(`2xl:col-span-${span['2xl']}`);

  return (
    <div className={`${spanClasses.join(' ')} ${className}`}>
      {children}
    </div>
  );
};