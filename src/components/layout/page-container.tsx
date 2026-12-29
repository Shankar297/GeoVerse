import React, { useState } from 'react';
import { Navbar } from './navbar';
import { Sidebar } from './sidebar';
import { MobileNavigation } from './mobile-navigation';
import { CommandPalette } from '../ui/command-palette';
import { GlobalSearchModal } from '../search/global-search-modal';
import { cn } from '../../utils/cn';

export interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  className,
  fullWidth = false,
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />
      <CommandPalette />
      <GlobalSearchModal />

      <div className="flex-1 flex w-full relative">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((prev) => !prev)}
        />

        <main
          className={cn(
            'flex-1 flex flex-col min-w-0 pb-20 md:pb-8 transition-all',
            fullWidth ? 'p-0' : 'p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full',
            className
          )}
        >
          {children}
        </main>
      </div>

      <MobileNavigation />
    </div>
  );
};
