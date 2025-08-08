
import React from 'react';
import Card from '../ui/Card';
import { RESUME_EDUCATION, RESUME_EXPERIENCE } from '../../constants';
import { ResumeItem } from '../../types';

const ResumeSection: React.FC<{ title: string, items: ResumeItem[] }> = ({ title, items }) => (
    <Card>
        <h2 className="text-3xl font-bold text-white mb-8">{title}</h2>
        <div className="space-y-8">
            {items.map((item, index) => (
                <div key={index} className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-1/4">
                        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                        <p className="text-neutral-400">{item.institution}</p>
                        <span className="inline-block mt-2 px-3 py-1 bg-neutral-700 text-lime-400 text-xs font-medium rounded-full">{item.period}</span>
                    </div>
                    <div className="w-full md:w-3/4 border-l-2 border-neutral-700 pl-6">
                        <p className="text-neutral-300 leading-relaxed">{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

const ResumePage: React.FC = () => {
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <h1 className="text-5xl font-extrabold text-white mb-10">My Resume</h1>
            <ResumeSection title="Education" items={RESUME_EDUCATION} />
            <ResumeSection title="Experience" items={RESUME_EXPERIENCE} />
        </div>
    );
};

export default ResumePage;
