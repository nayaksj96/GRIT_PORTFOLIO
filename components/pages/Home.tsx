
import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import { CREDENTIALS, SERVICES, WORKS, TESTIMONIALS, BLOG_POSTS, ICONS } from '../../constants';
import { WorkProject, BlogPost } from '../../types';

const WorksSlider: React.FC<{ items: WorkProject[] }> = ({ items }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    };

    return (
        <div className="relative h-full overflow-hidden">
            <div className="flex transition-transform duration-500 ease-in-out h-full" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {items.map(item => (
                    <div key={item.id} className="w-full flex-shrink-0 h-full">
                        <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover rounded-2xl" />
                        <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
                        <div className="absolute bottom-4 left-4 text-white">
                            <p className="text-sm text-neutral-300">{item.category}</p>
                            <h4 className="font-bold">{item.title}</h4>
                        </div>
                    </div>
                ))}
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={prevSlide} className="w-10 h-10 rounded-full bg-neutral-800/50 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <button onClick={nextSlide} className="w-10 h-10 rounded-full bg-neutral-800/50 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
                </button>
            </div>
        </div>
    );
};

const LatestBlogCard: React.FC<{ post: BlogPost }> = ({ post }) => (
    <Card className="flex flex-col">
        <div className="h-48 mb-6 overflow-hidden rounded-2xl">
            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
        </div>
        <div className="flex items-center gap-4 text-sm text-neutral-400 mb-2">
            <span>{post.category}</span>
            <span className="w-1 h-1 bg-neutral-500 rounded-full"></span>
            <span>{post.date}</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-2 flex-grow">{post.title}</h3>
        <a href="#" className="font-bold text-lime-400 flex items-center gap-2 group-hover:gap-3 transition-all">
            Read More {ICONS.arrowRight}
        </a>
    </Card>
);

const HomePage: React.FC = () => {
    const jobTitles = ["Web Developer", "UI/UX Designer"];
    const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
    const [displayedTitle, setDisplayedTitle] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const handleTyping = () => {
            const fullTitle = jobTitles[currentTitleIndex];
            if (isDeleting) {
                setDisplayedTitle(prev => prev.substring(0, prev.length - 1));
            } else {
                setDisplayedTitle(prev => fullTitle.substring(0, prev.length + 1));
            }

            if (!isDeleting && displayedTitle === fullTitle) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && displayedTitle === "") {
                setIsDeleting(false);
                setCurrentTitleIndex(prev => (prev + 1) % jobTitles.length);
            }
        };

        const typingSpeed = isDeleting ? 100 : 150;
        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [displayedTitle, isDeleting, currentTitleIndex, jobTitles]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4 lg:p-0">
            <Card className="col-span-1 md:col-span-2 xl:col-span-2 row-span-2 relative overflow-hidden flex flex-col justify-end">
                <img src="./Profile.jpg" alt="David Henderson" className="absolute inset-0 w-full h-full object-cover rounded-3xl z-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                <div className="relative z-20 text-white">
                    <h1 className="text-5xl font-extrabold">David Henderson</h1>
                    <p className="text-xl mt-2 h-7">{displayedTitle}<span className="animate-ping">|</span></p>
                </div>
            </Card>

            <Card>
                <img src="https://wpriverthemes.com/landing/gridx-html/assets/images/sign.png" alt="Signature" className="w-full h-full object-contain" />
            </Card>

            <Card className="flex flex-col justify-between">
                <div className="text-sm text-neutral-400">Specialization</div>
                <h3 className="text-xl font-bold text-white mt-auto">Services Offering</h3>
                <a href="#" className="font-bold text-lime-400 flex items-center gap-2 mt-4 group-hover:gap-3 transition-all">
                    View All {ICONS.arrowRight}
                </a>
            </Card>

            <Card className="col-span-1 md:col-span-2 xl:col-span-2 bg-neutral-900 border-none">
                <div className="grid grid-cols-2 gap-8 h-full">
                    {CREDENTIALS.map(cred => (
                        <div key={cred.label} className="flex flex-col items-center justify-center text-center">
                            <h2 className="text-5xl font-bold text-lime-400">{cred.value}</h2>
                            <p className="text-neutral-400 mt-2">{cred.label}</p>
                        </div>
                    ))}
                </div>
            </Card>

            <Card className="col-span-1 md:col-span-2 xl:col-span-2">
                <div className="flex flex-col h-full">
                    <h3 className="text-xl font-bold text-white mb-4">My Services</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
                        {SERVICES.slice(0, 4).map(service => (
                            <div key={service.title} className="p-4 bg-zinc-800/50 rounded-xl border border-neutral-700">
                                <span className="text-lime-400">{service.icon}</span>
                                <h4 className="font-semibold mt-2">{service.title}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            <Card className="col-span-1 md:col-span-2 xl:col-span-2 row-span-2">
                 <WorksSlider items={WORKS} />
            </Card>
            
            <LatestBlogCard post={BLOG_POSTS[0]} />

            <Card className="flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 rounded-full bg-neutral-700 mb-4 flex items-center justify-center text-lime-400 text-4xl font-bold">
                    D
                </div>
                <h3 className="text-xl font-bold text-white">David Henderson</h3>
                <p className="text-neutral-400">@davidhenderson</p>
                <div className="flex gap-4 mt-4">
                    <a href="#" className="text-neutral-400 hover:text-lime-400">{ICONS.twitter}</a>
                    <a href="#" className="text-neutral-400 hover:text-lime-400">{ICONS.github}</a>
                    <a href="#" className="text-neutral-400 hover:text-lime-400">{ICONS.linkedin}</a>
                </div>
            </Card>

            <Card className="col-span-1 md:col-span-2 xl:col-span-2 bg-gradient-to-br from-lime-400 to-green-500 text-black flex flex-col justify-between">
                <h2 className="text-4xl font-bold">Got a project?</h2>
                <a href="#" className="bg-white text-black px-6 py-3 rounded-full font-bold self-start mt-8 flex items-center gap-2 group-hover:gap-3 transition-all">
                    Let's Talk {ICONS.arrowRight}
                </a>
            </Card>

        </div>
    );
};

export default HomePage;
