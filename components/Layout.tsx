import React from 'react';
import { useLocation } from 'wouter';
import { AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location] = useLocation();
  return (
    <div className="bg-[#141414] text-white font-sans min-h-screen">
      <Navbar />
      <main className="transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-28 pb-12 sm:pb-16 lg:pb-20">
            <AnimatePresence mode="wait">
              {React.cloneElement(children as React.ReactElement, { key: location })}
            </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Layout;