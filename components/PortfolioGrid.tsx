import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Link } from 'wouter';
import { PlusIcon, CameraIcon, CodeIcon, BrushIcon, SpeakerIcon, DribbbleIcon, TwitterIcon, SparklesIcon } from './icons';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  },
};

const Card: React.FC<{ children: React.ReactNode; className?: string; href?: string }> = ({ children, className = '', href }) => {
  const content = (
    <motion.div
      variants={cardVariants}
      whileHover={href ? { y: -5, transition: { type: 'spring', stiffness: 300 } } : {}}
      className={`bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl p-6 relative overflow-hidden group h-full flex flex-col ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href}>
        <a className="block h-full cursor-pointer">{content}</a>
      </Link>
    );
  }

  return content;
};


const ActionButton: React.FC<{ href?: string }> = ({ href }) => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href?.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  
  const buttonContent = (
    <div className="absolute bottom-6 right-6 w-12 h-12 bg-zinc-900/80 backdrop-blur-sm border border-zinc-700 rounded-full flex items-center justify-center group-hover:bg-zinc-800 transition-colors duration-300 cursor-pointer">
      <div className="relative w-6 h-6">
        <motion.div 
            initial={{ rotate: -45 }} 
            animate={{ rotate: -45 }} 
            whileHover={{ rotate: 0 }}
            className="absolute inset-0"
        >
            <PlusIcon />
        </motion.div>
      </div>
    </div>
  );

  if (href) {
    return <a href={href} onClick={handleScroll} aria-label="View details">{buttonContent}</a>;
  }
  
  return <div aria-label="View details">{buttonContent}</div>;
};


const ProfileCard: React.FC = () => (
  <Card href="/about" className="lg:col-span-2 lg:row-span-2 flex flex-col md:flex-row items-center justify-start gap-8 p-8">
    <div className="relative w-64 h-64 flex-shrink-0">
        <motion.div 
            className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl"
            animate={{ rotate: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        ></motion.div>
        <img 
            src="me.png" 
            alt="David Henderson" 
            className="relative w-full h-full object-cover rounded-3xl border-4 border-zinc-900" 
        />
    </div>
    <div className="text-center md:text-left">
        <p className="text-zinc-400 text-sm tracking-widest">A WEB DESIGNER</p>
        <h1 className="text-4xl md:text-5xl font-bold mt-2">David<br/>Henderson.</h1>
        <p className="text-zinc-300 mt-4">I am a Web Designer based in san francisco.</p>
    </div>
  <ActionButton href="/about" />
</Card>
);

const MarqueeCard: React.FC = () => {
    const marqueeText = "LATEST WORK AND FEATURED • LATEST WORK AND FEATURED • ";
    return (
        <Card className="lg:col-span-2 flex items-center justify-center overflow-hidden">
             <motion.div
                className="whitespace-nowrap flex"
                animate={{
                    x: ['0%', '-100%'],
                }}
                transition={{
                    ease: 'linear',
                    duration: 20,
                    repeat: Infinity,
                }}
            >
                <span className="text-lg font-semibold tracking-widest">{marqueeText}</span>
                <span className="text-lg font-semibold tracking-widest">{marqueeText}</span>
            </motion.div>
        </Card>
    );
}

const CredentialsCard: React.FC = () => (
    <Card href="/resume">
        <div className="w-full flex items-center justify-center flex-grow">
             <svg viewBox="0 0 200 50" className="h-16 w-full text-white">
                <path d="M 10 25 C 20 10, 40 10, 50 25 S 70 40, 80 25 C 90 10, 110 10, 120 25 S 140 40, 150 25 C 160 10, 180 10, 190 25" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round"/>
            </svg>
        </div>
        <div className="mt-4 flex-shrink-0">
            <p className="text-zinc-400 text-sm tracking-widest">MORE ABOUT ME</p>
            <h2 className="text-2xl font-bold mt-1">Credentials</h2>
        </div>
        <ActionButton href="/resume"/>
    </Card>
);

const ProjectsCard: React.FC = () => (
    <Card href="/portfolio">
        <div className="relative w-full h-24 rounded-2xl overflow-hidden flex-shrink-0">
            <img src="https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?q=80&w=400&auto=format&fit=crop" alt="Meditation Course" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <p className="text-white font-bold text-xl uppercase">My Works</p>
            </div>
        </div>
         <div className="mt-4 flex-grow flex flex-col justify-end">
            <p className="text-zinc-400 text-sm tracking-widest">SHOWCASE</p>
            <h2 className="text-2xl font-bold mt-1">Projects</h2>
        </div>
        <ActionButton href="/portfolio"/>
    </Card>
);

const GFontsCard: React.FC = () => (
    <Card href="/blog">
        <div className="w-full flex items-center justify-center flex-grow">
             <div className="w-20 h-20 relative">
                <div className="absolute top-0 left-0 w-12 h-12 bg-yellow-400 rounded-full"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 bg-blue-500 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 w-12 h-12 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-75"></div>
            </div>
        </div>
        <div className="mt-4 flex-shrink-0">
            <p className="text-zinc-400 text-sm tracking-widest">BLOG</p>
            <h2 className="text-2xl font-bold mt-1">GFonts</h2>
        </div>
        <ActionButton href="/blog"/>
    </Card>
);

const ServicesCard: React.FC = () => (
    <Card href="/about" className="lg:col-span-2">
         <div className="w-full flex items-center justify-center gap-4 flex-grow">
             <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center"><CameraIcon /></div>
             <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center"><CodeIcon /></div>
             <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center"><BrushIcon /></div>
             <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center"><SpeakerIcon /></div>
        </div>
        <div className="mt-4 flex-shrink-0">
            <p className="text-zinc-400 text-sm tracking-widest">SPECIALIZATION</p>
            <h2 className="text-2xl font-bold mt-1">Services Offering</h2>
        </div>
        <ActionButton href="/about"/>
    </Card>
);


const ProfilesCard: React.FC = () => (
    <Card href="/contact">
         <div className="w-full flex items-center justify-center gap-4 flex-grow">
            <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center"><DribbbleIcon /></div>
            <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center"><TwitterIcon /></div>
        </div>
        <div className="mt-4 flex-shrink-0">
            <p className="text-zinc-400 text-sm tracking-widest">STAY WITH ME</p>
            <h2 className="text-2xl font-bold mt-1">Profiles</h2>
        </div>
        <ActionButton href="/contact"/>
    </Card>
);

const StatCard: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <Card className="text-center flex flex-col items-center justify-center p-4 md:p-6">
        <p className="text-4xl font-bold">{value}</p>
        <p className="text-zinc-400 text-xs tracking-widest uppercase mt-1">{label}</p>
    </Card>
);

const CtaCard: React.FC = () => (
  <Card className="lg:col-span-2 flex flex-col items-start justify-center text-left relative">
    <div className="absolute top-4 left-4"><SparklesIcon /></div>
    <div className="absolute bottom-4 right-4 rotate-180"><SparklesIcon /></div>
    <h2 className="text-4xl md:text-5xl font-bold">Let's</h2>
    <h2 className="text-4xl md:text-5xl font-bold">
      work <span className="text-blue-500">together.</span>
    </h2>
    <ActionButton href="#contact" />
  </Card>
);


const PortfolioGrid: React.FC = () => {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(180px,auto)] gap-6 w-full"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <ProfileCard />
      <MarqueeCard />
      <CredentialsCard />
      <ProjectsCard />
      <GFontsCard />
      <ServicesCard />
      <ProfilesCard />
      <StatCard value="07" label="Years Experience" />
      <StatCard value="+125" label="Clients Worldwide" />
      <StatCard value="+210" label="Total Projects" />
      <CtaCard />
    </motion.div>
  );
};

export default PortfolioGrid;