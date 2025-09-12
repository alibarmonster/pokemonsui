'use client';
import { useTheme } from 'next-themes';

const Main = () => {
  const { resolvedTheme } = useTheme();
  return (
    <div
      className={`justify-center items-center flex flex-col w-full flex-grow overflow-hidden${
        resolvedTheme === 'dark' ? 'bg-black' : 'bg-white'
      }`}>
      <h1 className='text-5xl font-bold mb-4 bg-gradient-to-br from-indigo-400 to-purple-600 bg-clip-text text-transparent'>
        Please Connect your wallet
      </h1>
      <p className={`text-[1.2rem] leading-relaxed ${resolvedTheme === 'dark' ? 'text-white-600' : 'text-gray-600'}`}>
        This is demo description you know
      </p>
    </div>
  );
};

export default Main;
