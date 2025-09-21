import React from 'react';
import { QueryProvider } from './QueryProvider';

interface AppProviderProps {
  children: React.ReactNode;
}

/**
 * Main application provider that combines all providers
 */
export function AppProvider({ children }: AppProviderProps) {
  return (
    <QueryProvider>
      {children}
    </QueryProvider>
  );
}