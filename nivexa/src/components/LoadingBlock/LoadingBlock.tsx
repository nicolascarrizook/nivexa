import React from 'react';
import { Spinner } from '../Spinner/Spinner';

export interface LoadingBlockProps {
  loading: boolean;
  children: React.ReactNode;
  message?: string;
  fullScreen?: boolean;
  overlay?: boolean;
  minHeight?: string;
  spinnerSize?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const LoadingBlock: React.FC<LoadingBlockProps> = ({
  loading,
  children,
  message = 'Loading...',
  fullScreen = false,
  overlay = false,
  minHeight = '200px',
  spinnerSize = 'lg',
  className = '',
}) => {
  if (!loading && !overlay) {
    return <>{children}</>;
  }

  const containerClass = fullScreen
    ? 'fixed inset-0 z-50'
    : overlay
    ? 'absolute inset-0 z-10'
    : 'relative';

  const backgroundClass = overlay || fullScreen
    ? 'bg-gray-900/90 backdrop-blur-sm'
    : 'bg-transparent';

  const LoadingContent = () => (
    <div 
      className={`${containerClass} ${backgroundClass} flex flex-col items-center justify-center ${className}`}
      style={!fullScreen && !overlay ? { minHeight } : {}}
    >
      <Spinner size={spinnerSize} color="primary" />
      {message && (
        <p className="mt-4 text-sm text-gray-400 font-light">{message}</p>
      )}
    </div>
  );

  if (loading) {
    if (overlay) {
      return (
        <div className="relative">
          {children}
          <LoadingContent />
        </div>
      );
    }
    return <LoadingContent />;
  }

  return <>{children}</>;
};