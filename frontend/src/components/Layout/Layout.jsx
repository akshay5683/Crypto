import React, { useEffect } from 'react';
import { useThemeStore } from '../../store/useStore';
import Navbar from './Navbar';

export default function Layout({ children }) {
  const { theme } = useThemeStore();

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
      <Navbar />
      
      <main>
        {children}
      </main>
    </div>
  );
}