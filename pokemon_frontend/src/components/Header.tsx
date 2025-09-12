'use client';
import { ConnectButton } from '@mysten/dapp-kit';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className='bg-background/90 backdrop-blur-[20px] border-b border-border sticky top-0 z-[1000] transition-all duration-300 ease-in-out flex min-w-screen justify-around h-18'>
      <div className=' mx-auto flex items-center px-8 py-4'>
        <a href='#' className='text-foreground font-bold text-xl'>
          POKEMONSUI
        </a>
      </div>

      <div className='flex justify-center items-center'>
        <nav>
          <ul className='flex gap-6'>
            <li className=''>
              <a
                href='#'
                className='no-underline font-medium py-2 relative transition-all duration-300 ease-in-out group font-mono'>
                Home
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>
            </li>

            <li className=''>
              <a
                href='#'
                className='no-underline font-medium py-2 relative transition-all duration-300 ease-in-out group font-mono'>
                Marketplace
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>
            </li>

            <li className=''>
              <a
                href='#'
                className='no-underline font-medium py-2 relative transition-all duration-300 ease-in-out group font-mono'>
                Guild
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className='flex items-center justify-center gap-6'>
        <ConnectButton />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
