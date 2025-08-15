import React from 'react';
import { motion, Variants, Transition } from 'framer-motion';
import { DevIcon, DesignIcon, SeoIcon, MarketingIcon } from '../components/icons';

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

const SectionTitle: React.FC<{ title: string; subtitle: string; backgroundText: string; }> = ({ title, subtitle, backgroundText }) => (
    <div className="relative mb-12 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-zinc-800/90 uppercase tracking-widest">{backgroundText}</h2>
        <p className="absolute w-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl md:text-4xl font-bold">
            <span className="text-zinc-400">{title}</span> <span className="text-white">{subtitle}</span>
        </p>
    </div>
);

const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; description: string; delay: number }> = ({ icon, title, description, delay }) => (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay }}
        className="bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl p-8"
    >
        <div className="text-blue-500 mb-4">{icon}</div>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-zinc-400">{description}</p>
    </motion.div>
);

const ClientMarquee: React.FC = () => {
    const logos = [
        "https://gridx.vercel.app/assets/img/client/1.svg",
        "https://gridx.vercel.app/assets/img/client/2.svg",
        "https://gridx.vercel.app/assets/img/client/3.svg",
        "https://gridx.vercel.app/assets/img/client/4.svg",
        "https://gridx.vercel.app/assets/img/client/5.svg",
    ];
    const marqueeLogos = [...logos, ...logos, ...logos];

    return (
        <div className="relative w-full overflow-hidden bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl p-8 mt-16">
            <motion.div
                className="flex gap-16"
                animate={{ x: ['0%', '-100%'] }}
                transition={{
                    ease: 'linear',
                    duration: 25,
                    repeat: Infinity,
                }}
            >
                {marqueeLogos.map((logo, index) => (
                    <img key={index} src={logo} alt={`client logo ${index + 1}`} className="h-10 object-contain flex-shrink-0" />
                ))}
            </motion.div>
        </div>
    );
};

const About: React.FC = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="space-y-20"
    >
      <section>
        <SectionTitle title="About" subtitle="Me" backgroundText="About Me" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-2"
            >
                <img src="me.png" alt="David Henderson" className="rounded-3xl w-full" />
            </motion.div>
            <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="lg:col-span-3"
            >
                <h3 className="text-3xl font-bold mb-4">Who am i?</h3>
                <p className="text-zinc-300 text-lg mb-6">I'm a Web Designer & Front-end Developer from San Francisco, USA. I create custom websites to help businesses do better online.</p>
                <p className="text-zinc-400 mb-8">My main goal is to create user-friendly and beautiful websites that are easy to navigate and that help businesses achieve their goals. I'm always learning new things and I'm excited to see what the future holds for web development.</p>
                <div className="border-t border-b border-zinc-700/50 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><span className="font-semibold text-zinc-400">Name:</span> David Henderson</div>
                    <div><span className="font-semibold text-zinc-400">Email:</span> <span className="text-blue-500">chat@henderson.com</span></div>
                </div>
                 <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors mt-8"
                >
                    Download CV
                </motion.button>
            </motion.div>
        </div>
      </section>

      <section>
         <h3 className="text-3xl font-bold mb-8 text-center">What I Do!</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
                icon={<DesignIcon className="w-10 h-10"/>} 
                title="Web Design" 
                description="Crafting visually stunning and user-friendly websites."
                delay={0.1}
            />
            <ServiceCard 
                icon={<DevIcon className="w-10 h-10"/>} 
                title="Development" 
                description="Building robust, scalable, and high-performance web applications."
                delay={0.2}
            />
            <ServiceCard 
                icon={<SeoIcon className="w-10 h-10"/>}
                title="SEO"
                description="Optimizing sites to rank higher on search engines and attract organic traffic."
                delay={0.3}
            />
            <ServiceCard 
                icon={<MarketingIcon className="w-10 h-10"/>}
                title="Marketing"
                description="Creating and executing strategies to boost online presence and engagement."
                delay={0.4}
            />
         </div>
      </section>

      <section>
        <h3 className="text-3xl font-bold mb-8 text-center">Clients</h3>
        <ClientMarquee />
      </section>

    </motion.div>
  );
};

export default About;