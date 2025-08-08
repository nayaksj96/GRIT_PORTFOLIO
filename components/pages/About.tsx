
import React from 'react';
import Card from '../ui/Card';
import { SERVICES, TESTIMONIALS, ICONS } from '../../constants';

const AboutPage: React.FC = () => {
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <h1 className="text-5xl font-extrabold text-white mb-10">About Me</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <Card>
                        <img src="https://picsum.photos/seed/profile/800/800" alt="David Henderson" className="rounded-2xl w-full" />
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Card className="h-full flex flex-col justify-center">
                        <h2 className="text-3xl font-bold text-white">David Henderson</h2>
                        <h3 className="text-xl text-lime-400 mb-4">A Passionate Web Developer & UI/UX Designer</h3>
                        <p className="text-neutral-300 leading-relaxed">
                            With over 10 years of experience, I specialize in creating beautiful, functional, and user-centered digital experiences. My passion lies in solving complex problems and turning ideas into reality through code and design. I thrive on collaborating with teams to build innovative products that delight users and drive business goals.
                        </p>
                    </Card>
                </div>
            </div>

            <Card>
                <h2 className="text-3xl font-bold text-white mb-6 text-center">What I Do!</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SERVICES.map((service, index) => (
                        <div key={index} className="p-6 bg-zinc-800/50 rounded-xl border border-neutral-700 flex items-start gap-4 hover:border-lime-400 transition-colors">
                           <span className="text-lime-400 text-3xl mt-1">{service.icon}</span>
                            <div>
                                <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                                <p className="text-neutral-400">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            <Card>
                <h2 className="text-3xl font-bold text-white mb-6 text-center">Testimonials</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TESTIMONIALS.map((testimonial, index) => (
                        <div key={index} className="p-6 bg-zinc-800/50 rounded-xl border border-neutral-700">
                            <p className="text-neutral-300 italic mb-4">"{testimonial.text}"</p>
                            <div className="flex items-center gap-4">
                                <img src={testimonial.imageUrl} alt={testimonial.author} className="w-14 h-14 rounded-full object-cover"/>
                                <div>
                                    <h4 className="font-bold text-white">{testimonial.author}</h4>
                                    <p className="text-sm text-neutral-400">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

        </div>
    );
};

export default AboutPage;
