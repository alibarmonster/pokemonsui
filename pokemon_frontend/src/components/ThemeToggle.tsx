'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className='border-2 rounded-full w-11 h-11 flex items-center justify-center transition-all duration-300 ease-in-out hover:rotate-180'>
      {theme === 'dark' ? '🌞' : '🌙'}
    </button>
  );
}
