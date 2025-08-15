import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, Variants, Transition } from 'framer-motion';
import { ExternalLinkIcon, GithubIcon, XIcon } from '../components/icons';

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

interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  projectUrl: string;
  githubUrl: string;
}

const portfolioData: Project[] = [
  { id: 1, title: 'Brand Identity', category: 'Branding', imageUrl: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?q=80&w=600', description: 'A complete brand overhaul for a leading tech startup, focusing on a modern and clean aesthetic that resonates with their target audience.', projectUrl: '#', githubUrl: '#' },
  { id: 2, title: 'E-commerce Platform', category: 'Web Design', imageUrl: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?q=80&w=600', description: 'Designed and developed a scalable e-commerce solution with a custom CMS, resulting in a 40% increase in user engagement.', projectUrl: '#', githubUrl: '#' },
  { id: 3, title: 'Mobile App API', category: 'Development', imageUrl: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=600', description: 'Built a secure and efficient RESTful API to power a cross-platform mobile application, serving over 100,000 active users.', projectUrl: '#', githubUrl: '#' },
  { id: 4, title: 'SaaS Dashboard', category: 'Web Design', imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600', description: 'A user-centric dashboard design for a SaaS product, featuring data visualization and intuitive navigation to enhance user productivity.', projectUrl: '#', githubUrl: '#' },
  { id: 5, title: 'Company Rebrand', category: 'Branding', imageUrl: 'https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=600', description: 'Led the creative direction for a company-wide rebrand, including a new logo, style guide, and marketing materials.', projectUrl: '#', githubUrl: '#' },
  { id: 6, title: 'Node.js Backend', category: 'Development', imageUrl: 'https://images.unsplash.com/photo-1542831371-d531d36971ad?q=80&w=600', description: 'Developed a high-performance backend system using Node.js and Express, improving API response times by over 50%.', projectUrl: '#', githubUrl: '#' },
];

const categories = ['All', 'Web Design', 'Development', 'Branding'];

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        className="bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-2 sticky top-0 bg-[#1f1f1f] flex justify-end">
            <button onClick={onClose} className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors" aria-label="Close project details">
                <XIcon />
            </button>
        </div>
        <div className="p-8 pt-0">
            <img src={project.imageUrl} alt={project.title} className="w-full h-auto max-h-96 object-cover rounded-2xl mb-6" />
            <span className="inline-block bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full text-sm font-semibold mb-3">{project.category}</span>
            <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
            <p className="text-zinc-300 mb-6">{project.description}</p>
            <div className="flex items-center gap-4">
                <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-blue-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-700 transition-colors">
                    <ExternalLinkIcon className="w-5 h-5" />
                    View Project
                </a>
                 <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-300 font-semibold py-2 px-5 rounded-lg hover:bg-zinc-800 transition-colors">
                    <GithubIcon className="w-5 h-5" />
                    Source Code
                </a>
            </div>
        </div>
      </motion.div>
    </motion.div>
  );
};


const PortfolioPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  useEffect(() => {
    if (selectedProject) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
    return () => {
        document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);


  const filteredProjects = useMemo(() => 
    activeFilter === 'All'
      ? portfolioData
      : portfolioData.filter(p => p.category === activeFilter),
    [activeFilter]
  );

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <SectionTitle title="My" subtitle="Portfolio" backgroundText="Works" />

      <div className="flex justify-center flex-wrap gap-4 mb-12">
        {categories.map(category => (
          <motion.button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-5 py-2 text-sm font-semibold rounded-full transition-colors ${
              activeFilter === category ? 'bg-blue-600 text-white' : 'bg-[#1f1f1f] border border-zinc-700/50 text-zinc-300 hover:bg-zinc-800'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category}
          </motion.button>
        ))}
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence>
          {filteredProjects.map(project => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <img src={project.imageUrl} alt={project.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                  <div className="p-6 w-full">
                    <p className="text-sm text-zinc-400">{project.category}</p>
                    <h3 className="text-xl font-bold text-white mt-1">{project.title}</h3>
                  </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </AnimatePresence>

    </motion.div>
  );
};

export default PortfolioPage;