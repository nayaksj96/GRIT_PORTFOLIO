import React from 'react';
import { motion, Variants, Transition } from 'framer-motion';
import { ArrowRightIcon } from '../components/icons';

const SectionTitle: React.FC<{ title: string; subtitle: string; backgroundText: string; }> = ({ title, subtitle, backgroundText }) => (
    <div className="relative mb-12 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-zinc-800/90 uppercase tracking-widest">{backgroundText}</h2>
        <p className="absolute w-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl md:text-4xl font-bold">
            <span className="text-zinc-400">{title}</span> <span className="text-white">{subtitle}</span>
        </p>
    </div>
);

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition: Transition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

const blogData = [
    {
        id: 1,
        title: "The 10 Best Free Fonts for Designers in 2024",
        date: "Oct 01, 2024",
        imageUrl: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=600",
    },
    {
        id: 2,
        title: "How to Build a Design System in Figma",
        date: "Sep 25, 2024",
        imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600",
    },
    {
        id: 3,
        title: "A Deep Dive into React Server Components",
        date: "Sep 18, 2024",
        imageUrl: "https://images.unsplash.com/photo-1592609931095-54a2168ae893?q=80&w=600",
    },
    {
        id: 4,
        title: "Mastering CSS Grid for Modern Web Layouts",
        date: "Sep 10, 2024",
        imageUrl: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=600",
    },
     {
        id: 5,
        title: "Accessibility Best Practices for Web Developers",
        date: "Sep 02, 2024",
        imageUrl: "https://images.unsplash.com/photo-1562813733-b31f71025d54?q=80&w=600",
    },
    {
        id: 6,
        title: "Why Tailwind CSS is a Game Changer",
        date: "Aug 28, 2024",
        imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600",
    },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }),
};


const BlogPage: React.FC = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <SectionTitle title="My" subtitle="Blog" backgroundText="Posts" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogData.map((post, i) => (
            <motion.div
                key={post.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                className="group bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl overflow-hidden flex flex-col"
            >
                <div className="overflow-hidden">
                    <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                    <p className="text-sm text-zinc-400 mb-2">{post.date}</p>
                    <h3 className="text-xl font-bold text-white flex-grow">{post.title}</h3>
                    <a href="#" className="flex items-center gap-2 text-blue-500 mt-4 font-semibold self-start">
                        Read More
                        <motion.div transition={{ ease: "easeOut", duration: 0.2 }} whileHover={{ x: 4 }}>
                            <ArrowRightIcon className="w-5 h-5" />
                        </motion.div>
                    </a>
                </div>
            </motion.div>
        ))}
      </div>

    </motion.div>
  );
};

export default BlogPage;