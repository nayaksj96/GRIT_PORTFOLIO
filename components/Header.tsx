
import React from 'react';
import { NAV_LINKS, ICONS } from '../constants';
import { Page } from '../types';

interface HeaderProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
    isMobileMenuOpen: boolean;
    setIsMobileMenuOpen: (isOpen: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ activePage, setActivePage, isMobileMenuOpen, setIsMobileMenuOpen }) => {
    return (
        <header className="fixed lg:relative top-0 left-0 right-0 lg:top-auto lg:left-auto lg:right-auto bg-[#1a1a1a]/80 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none z-40 p-4 lg:p-0">
            <div className="flex items-center justify-between max-w-full mx-auto">
                <div className="lg:hidden font-black text-2xl text-white">D.</div>
                
                <div className="hidden lg:flex w-full justify-end">
                  <nav className="bg-[#1f1f1f] border border-[#383838] rounded-full p-2 flex items-center gap-2">
                      {NAV_LINKS.map(link => (
                          <button
                              key={link.page}
                              onClick={() => setActivePage(link.page)}
                              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                                  activePage === link.page 
                                  ? 'bg-lime-400 text-black' 
                                  : 'text-neutral-300 hover:bg-neutral-700'
                              }`}
                          >
                              {link.name}
                          </button>
                      ))}
                  </nav>
                </div>

                <div className="flex items-center gap-4">
                    <button className="hidden lg:block bg-transparent border-2 border-lime-400 text-lime-400 px-6 py-3 rounded-full text-sm font-bold hover:bg-lime-400 hover:text-black transition-all duration-300 transform hover:scale-105">
                        Let's Talk
                    </button>
                    <button 
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden text-white p-2"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? ICONS.close : ICONS.menu}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 right-0 mt-2 bg-[#1f1f1f] border border-[#383838] rounded-2xl mx-4 p-4">
                    <nav className="flex flex-col gap-2">
                        {NAV_LINKS.map(link => (
                            <button
                                key={link.page}
                                onClick={() => setActivePage(link.page)}
                                className={`px-4 py-3 rounded-lg text-left font-medium transition-colors duration-300 ${
                                    activePage === link.page
                                    ? 'bg-lime-400 text-black'
                                    : 'text-neutral-300 hover:bg-neutral-700'
                                }`}
                            >
                                {link.name}
                            </button>
                        ))}
                    </nav>
                     <button className="mt-4 w-full bg-lime-400 text-black px-6 py-3 rounded-lg text-sm font-bold hover:bg-lime-500 transition-all duration-300">
                        Let's Talk
                    </button>
                </div>
            )}
        </header>
    );
};

export default Header;
