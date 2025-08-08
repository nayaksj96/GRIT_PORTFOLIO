
import React from 'react';
import Card from '../ui/Card';
import { ICONS } from '../../constants';

const ContactInfoCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start gap-4 p-6 bg-zinc-800/50 rounded-xl border border-neutral-700">
        <div className="text-lime-400 text-3xl mt-1">{icon}</div>
        <div>
            <h3 className="text-lg font-semibold text-neutral-400">{title}</h3>
            <div className="text-white text-lg">{children}</div>
        </div>
    </div>
);

const ContactPage: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        // Here you would typically handle form submission, e.g., send data to a backend.
        const form = e.target as HTMLFormElement;
        form.reset();
    };

    return (
        <div className="space-y-6 p-4 lg:p-0">
            <h1 className="text-5xl font-extrabold text-white mb-10">Contact Me</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <ContactInfoCard icon={ICONS.mail} title="Email">
                    <a href="mailto:hello@david.com" className="hover:text-lime-400 transition-colors">hello@david.com</a>
                </ContactInfoCard>
                <ContactInfoCard icon={ICONS.phone} title="Phone">
                    <a href="tel:+1234567890" className="hover:text-lime-400 transition-colors">+1 234 567 890</a>
                </ContactInfoCard>
                <ContactInfoCard icon={ICONS.location} title="Address">
                    <p>123 Creative Lane, <br/>Design City, CA 90210</p>
                </ContactInfoCard>
            </div>
            
            <Card>
                <h2 className="text-3xl font-bold text-white mb-6">Get in Touch</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-2">Your Name</label>
                            <input type="text" id="name" name="name" required className="w-full bg-neutral-800 border border-neutral-600 rounded-lg px-4 py-3 text-white focus:ring-lime-400 focus:border-lime-400 transition-colors"/>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">Your Email</label>
                            <input type="email" id="email" name="email" required className="w-full bg-neutral-800 border border-neutral-600 rounded-lg px-4 py-3 text-white focus:ring-lime-400 focus:border-lime-400 transition-colors"/>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-neutral-300 mb-2">Subject</label>
                        <input type="text" id="subject" name="subject" required className="w-full bg-neutral-800 border border-neutral-600 rounded-lg px-4 py-3 text-white focus:ring-lime-400 focus:border-lime-400 transition-colors"/>
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-neutral-300 mb-2">Your Message</label>
                        <textarea id="message" name="message" rows={6} required className="w-full bg-neutral-800 border border-neutral-600 rounded-lg px-4 py-3 text-white focus:ring-lime-400 focus:border-lime-400 transition-colors"></textarea>
                    </div>
                    <div>
                        <button type="submit" className="px-8 py-4 rounded-full bg-lime-400 text-black font-bold hover:bg-lime-500 transition-colors transform hover:scale-105">
                            Send Message
                        </button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default ContactPage;
