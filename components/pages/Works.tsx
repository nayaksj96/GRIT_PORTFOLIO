
import React, { useState, useMemo } from 'react';
import Card from '../ui/Card';
import { WORKS, ICONS } from '../../constants';
import { WorkProject } from '../../types';

const WorksPage: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = useMemo(() => ['All', ...new Set(WORKS.map(w => w.category))], []);

    const filteredWorks = useMemo(() => {
        if (activeFilter === 'All') {
            return WORKS;
        }
        return WORKS.filter(work => work.category === activeFilter);
    }, [activeFilter]);

    return (
        <div className="space-y-6 p-4 lg:p-0">
            <h1 className="text-5xl font-extrabold text-white mb-10">My Works</h1>

            <Card>
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {filters.map(filter => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                                activeFilter === filter
                                ? 'bg-lime-400 text-black'
                                : 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredWorks.map(work => (
                        <div key={work.id} className="group relative overflow-hidden rounded-2xl">
                            <img src={work.imageUrl} alt={work.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-colors duration-300"></div>
                            <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <p className="text-sm text-neutral-300">{work.category}</p>
                                <h3 className="text-xl font-bold text-white">{work.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default WorksPage;
