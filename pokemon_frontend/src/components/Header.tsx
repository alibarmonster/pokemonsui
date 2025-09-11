'use client';
import { ConnectButton } from '@mysten/dapp-kit';
import { useState } from 'react';

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };
  return (
    <header
      className={`bg-white/90 backdrop-blur-[20px] border-b border-black/5 sticky top-0 z-[1000] transition-all duration-300 ease-in-out flex min-w-screen justify-around h-18 ${
        isDarkMode ? 'dark:bg-gray-900/90 dark:border-white/10' : ''
      }`}>
      <div className=' mx-auto flex items-center px-8 py-4'>
        <a
          href='#'
          className={`text-2xl font-semibold transition-colors duration-300 ease-in-out ${
            isDarkMode ? 'text-white' : 'text-gray-800'
          }`}>
          POKEMONSUI
        </a>
      </div>

      <div className='flex justify-center items-center'>
        <nav>
          <ul className='flex gap-6'>
            <li className=''>
              <a
                href='#'
                className={`no-underline font-medium py-2 relative transition-all duration-300 ease-in-out group font-mono ${
                  isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-800'
                }`}>
                Home
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>
            </li>

            <li className=''>
              <a
                href='#'
                className={`no-underline font-medium py-2 relative transition-all duration-300 ease-in-out group font-mono ${
                  isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-800'
                }`}>
                Marketplace
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>
            </li>

            <li className=''>
              <a
                href='#'
                className={`no-underline font-medium py-2 relative transition-all duration-300 ease-in-out group font-mono ${
                  isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-800'
                }`}>
                Guild
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className='flex items-center justify-center gap-6'>
        <ConnectButton />

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className={`border-2 rounded-full w-11 h-11 flex items-center justify-center transition-all duration-300 ease-in-out hover:rotate-180 ${
            isDarkMode ? 'border-gray-600 hover:border-blue-500 text-white' : 'border-gray-200 hover:border-blue-500'
          }`}>
          <span className='text-xl'>{isDarkMode ? '🌙' : '☀️'}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
