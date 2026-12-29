import React from 'react';
import { useTheme } from '../hooks/use-theme';

export interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
  useTheme(); // Synchronizes theme state with <html> root class
  return <>{children}</>;
};
