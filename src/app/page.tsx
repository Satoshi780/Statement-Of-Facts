"use client";

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { WelcomePage } from '@/components/app/welcome-page';
import { ExtractPage } from '@/components/app/extract-page';

type Page = 'welcome' | 'extract';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>('welcome');

  const handleGetStarted = () => {
    setCurrentPage('extract');
  };

  const handleBackToWelcome = () => {
    setCurrentPage('welcome');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {currentPage === 'welcome' ? (
          <WelcomePage onGetStarted={handleGetStarted} />
        ) : (
          <ExtractPage onBackToWelcome={handleBackToWelcome} />
        )}
      </main>
    </div>
  );
}
