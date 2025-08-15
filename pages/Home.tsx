import React from 'react';
import { motion, Transition } from 'framer-motion';
import PortfolioGrid from '../components/PortfolioGrid';
import ContactSection from '../components/ContactSection';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition: Transition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

const Home: React.FC = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <PortfolioGrid />
      <ContactSection />
    </motion.div>
  );
};

export default Home;