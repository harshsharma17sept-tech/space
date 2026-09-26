'use client';

import React from 'react';
import { AssureStoreProvider } from '@/lib/assure-store';
import Navbar from './Navbar';
import Footer from './Footer';

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AssureStoreProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </div>
    </AssureStoreProvider>
  );
}
