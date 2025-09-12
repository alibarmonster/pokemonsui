'use client';
import Main from '@/components/Main';
import Header from '@/components/Header';
import { AdoptComponent } from '@/components/AdoptComponent';
import { useCurrentAccount } from '@mysten/dapp-kit';

export default function Home() {
  const currentAccount = useCurrentAccount();
  return (
    <div className='min-h-screen flex flex-col overflow-hidden'>
      <Header />
      {!currentAccount ? <Main /> : <AdoptComponent />}
    </div>
  );
}
