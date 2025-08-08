
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import LeftSidebar from './components/LeftSidebar';
import Header from './components/Header';
import HomePage from './components/pages/Home';
import AboutPage from './components/pages/About';
import ResumePage from './components/pages/Resume';
import WorksPage from './components/pages/Works';
import BlogPage from './components/pages/Blog';
import ContactPage from './components/pages/Contact';

const PageContent: React.FC<{ page: Page }> = ({ page }) => {
    switch (page) {
        case 'home':
            return <HomePage />;
        case 'about':
            return <AboutPage />;
        case 'resume':
            return <ResumePage />;
        case 'works':
            return <WorksPage />;
        case 'blog':
            return <BlogPage />;
        case 'contact':
            return <ContactPage />;
        default:
            return <HomePage />;
    }
};

const App: React.FC = () => {
    const [activePage, setActivePage] = useState<Page>('home');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [animatedPage, setAnimatedPage] = useState<Page>(activePage);
    const [isAnimating, setIsAnimating] = useState(false);

    const handleSetPage = (page: Page) => {
        if (page !== activePage) {
            setIsAnimating(true);
            setTimeout(() => {
                setActivePage(page);
                setAnimatedPage(page);
                setIsAnimating(false);
            }, 300); // match transition duration
        }
        setIsMobileMenuOpen(false);
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [activePage]);

    return (
        <div className="min-h-screen p-4 lg:p-6 xl:p-8">
            <div className="relative mx-auto max-w-[1600px] flex">
                <LeftSidebar />
                <div className="flex-grow lg:ml-[110px]">
                    <Header 
                        activePage={activePage} 
                        setActivePage={handleSetPage} 
                        isMobileMenuOpen={isMobileMenuOpen}
                        setIsMobileMenuOpen={setIsMobileMenuOpen}
                    />
                    <main className={`relative mt-20 lg:mt-0 transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
                        <div key={animatedPage}>
                            <PageContent page={activePage} />
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default App;
