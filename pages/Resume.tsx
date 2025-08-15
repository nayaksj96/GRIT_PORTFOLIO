import React from 'react';
import { motion, Variants, Transition } from 'framer-motion';
import { CalendarIcon, BookOpenIcon } from '../components/icons';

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
    <div className="relative mb-16 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-zinc-800/90 uppercase tracking-widest">{backgroundText}</h2>
        <p className="absolute w-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl md:text-4xl font-bold">
            <span className="text-zinc-400">{title}</span> <span className="text-white">{subtitle}</span>
        </p>
    </div>
);

const TimelineItem: React.FC<{ date: string; title: string; subtitle: string; description: string; isLast?: boolean }> = ({ date, title, subtitle, description, isLast = false }) => (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className={`relative pl-12 ${!isLast ? 'pb-10' : ''}`}
    >
        <div className="absolute left-[7px] top-1 bottom-0 w-px bg-zinc-700">
            {isLast && <div className="h-full w-full bg-gradient-to-t from-transparent to-zinc-700"></div>}
        </div>
        <div className="absolute left-0 top-1 w-4 h-4 bg-zinc-700 border-4 border-[#1f1f1f] rounded-full"></div>
        <div className="absolute left-[2px] top-[6px] w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
        
        <p className="text-sm text-zinc-400 bg-zinc-900/50 inline-block px-2 py-1 rounded-md mb-3">{date}</p>
        <h4 className="text-xl font-semibold">{title} <span className="text-zinc-400 font-normal text-lg">- {subtitle}</span></h4>
        <p className="text-zinc-300 mt-2">{description}</p>
    </motion.div>
);

const SkillBar: React.FC<{ skill: string; percentage: number; delay: number }> = ({ skill, percentage, delay }) => (
    <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="mb-6"
    >
        <div className="flex justify-between items-center mb-1">
            <span className="text-zinc-300">{skill}</span>
            <span className="text-sm text-zinc-400">{percentage}%</span>
        </div>
        <div className="w-full bg-zinc-900 border border-zinc-700/50 rounded-full h-2">
            <motion.div 
                className="bg-blue-500 h-full rounded-full" 
                initial={{ width: 0 }}
                whileInView={{ width: `${percentage}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut", delay: delay + 0.2 }}
            />
        </div>
    </motion.div>
);

const Resume: React.FC = () => {
    const experienceData = [
        { date: "2020 - Present", title: "Lead Developer", subtitle: "Blockdots, London", description: "Lead a team of front-end developers in creating responsive and high-performance web applications using React and Next.js." },
        { date: "2018 - 2020", title: "Front-End Developer", subtitle: "Google, SFO", description: "Developed and maintained user-facing features for various Google products, focusing on accessibility and cross-browser compatibility." },
        { date: "2016 - 2018", title: "UI/UX Designer", subtitle: "Envato, Melbourne", description: "Designed intuitive user interfaces for web and mobile applications, conducting user research and creating wireframes and prototypes." },
    ];

    const educationData = [
        { date: "2012 - 2016", title: "B.Sc in Computer Science", subtitle: "Stanford University", description: "Graduated with honors, focusing on human-computer interaction and software engineering." },
        { date: "2010 - 2012", title: "A-Levels in Science", subtitle: "Cambridge University", description: "Achieved top grades in Mathematics, Physics, and Computer Science." },
    ];

    const workingSkills = [
        { skill: "Web Design", percentage: 90 },
        { skill: "React.js", percentage: 95 },
        { skill: "TypeScript", percentage: 85 },
        { skill: "Node.js", percentage: 75 },
    ];

    const knowledges = ["Framer Motion", "Tailwind CSS", "Git & GitHub", "REST APIs", "CI/CD", "Figma"];

    return (
        <motion.div
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
        >
            <SectionTitle title="My" subtitle="Resume" backgroundText="Resume" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                {/* Left Column: Timeline */}
                <div className="space-y-12">
                    <div>
                        <h3 className="text-2xl font-bold flex items-center gap-3 mb-8"><CalendarIcon className="w-6 h-6 text-blue-500" /> Experience</h3>
                        <div className="bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl p-6 md:p-8">
                            {experienceData.map((item, index) => (
                                <TimelineItem key={index} {...item} isLast={index === experienceData.length - 1} />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold flex items-center gap-3 mb-8"><BookOpenIcon className="w-6 h-6 text-blue-500" /> Education</h3>
                        <div className="bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl p-6 md:p-8">
                            {educationData.map((item, index) => (
                                <TimelineItem key={index} {...item} isLast={index === educationData.length - 1} />
                            ))}
                        </div>
                    </div>
                </div>
                
                {/* Right Column: Skills */}
                <div className="space-y-12">
                     <div>
                        <h3 className="text-2xl font-bold mb-8">Working Skills</h3>
                        <div className="bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl p-6 md:p-8">
                            {workingSkills.map((skill, index) => (
                                <SkillBar key={index} {...skill} delay={index * 0.1} />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold mb-8">Knowledges</h3>
                        <div className="bg-[#1f1f1f] border border-zinc-700/50 rounded-3xl p-6 md:p-8">
                           <div className="flex flex-wrap gap-3">
                                {knowledges.map((knowledge, index) => (
                                    <motion.span 
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        className="bg-zinc-900 border border-zinc-700 text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg"
                                    >
                                        {knowledge}
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Resume;