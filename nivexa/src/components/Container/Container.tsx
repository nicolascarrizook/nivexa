import React from 'react';

export interface ContainerProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  maxWidth = 'xl',
  padding = 'md',
  className = '',
}) => {
  const maxWidthClasses = {
    sm: 'max-w-screen-sm',     // 640px
    md: 'max-w-screen-md',     // 768px
    lg: 'max-w-screen-lg',     // 1024px
    xl: 'max-w-screen-xl',     // 1280px
    '2xl': 'max-w-screen-2xl', // 1536px
    '3xl': 'max-w-screen-3xl', // 1920px
    full: 'max-w-full',
  };

  const paddingClasses = {
    none: '',
    sm: 'px-4 sm:px-6 lg:px-8',
    md: 'px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16',
    lg: 'px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24',
  };

  return (
    <div className={`${maxWidthClasses[maxWidth]} ${paddingClasses[padding]} mx-auto w-full ${className}`}>
      {children}
    </div>
  );
};