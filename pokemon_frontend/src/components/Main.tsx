'use client';
import { useState } from 'react';

const Main = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className='justify-center items-center flex flex-col bg-white w-full flex-grow overflow-hidden'>
      <h1 className='text-5xl font-bold mb-4 bg-gradient-to-br from-indigo-400 to-purple-600 bg-clip-text text-transparent'>
        Please Connect your wallet
      </h1>
      <p className='text-[1.2rem] text-gray-600 leading-relaxed'>This is demo description you know</p>
    </div>
  );
};

export default Main;
