import React, { useEffect } from 'react';
import { useThemeStore, useNavigationStore } from '../../store/useStore';
import { cn } from '../../lib/utils';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout({ children }) {
  const { theme } = useThemeStore();
  const { sidebarOpen } = useNavigationStore();

  useEffect(() => {
    // Apply theme to document
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      
      <main className={cn(
        'pt-16 transition-all duration-300',
        sidebarOpen ? 'ml-64' : 'ml-16'
      )}>
        <div className="min-h-[calc(100vh-4rem)]">
          {children}
        </div>
      </main>
    </div>
  );
}