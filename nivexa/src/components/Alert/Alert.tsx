import React from 'react';

export interface AlertProps {
  variant?: 'success' | 'warning' | 'error' | 'info';
  title?: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  dismissible = false,
  onDismiss,
  className = '',
}) => {
  const baseClass = 'p-3 rounded-lg border bg-gradient-to-r font-light text-sm';
  
  const variantClasses = {
    success: 'from-green-500/10 to-transparent border-green-500/30 text-green-400',
    warning: 'from-yellow-500/10 to-transparent border-yellow-500/30 text-yellow-400',
    error: 'from-red-500/10 to-transparent border-red-500/30 text-red-400',
    info: 'from-blue-500/10 to-transparent border-blue-500/30 text-blue-400',
  };

  const iconMap = {
    success: '✓',
    warning: '⚠',
    error: '✕',
    info: 'ℹ',
  };

  return (
    <div className={`${baseClass} ${variantClasses[variant]} ${className}`}>
      <div className="flex items-start">
        <span className="mr-2 text-base">{iconMap[variant]}</span>
        <div className="flex-1">
          {title && (
            <h4 className="font-normal mb-1">{title}</h4>
          )}
          <div className="text-sm opacity-90">{children}</div>
        </div>
        {dismissible && (
          <button
            onClick={onDismiss}
            className="ml-2 text-current opacity-60 hover:opacity-100 transition-opacity"
            aria-label="Dismiss"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};