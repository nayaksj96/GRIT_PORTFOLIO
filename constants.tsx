
import { Page, Service, Credential, WorkProject, Testimonial, ResumeItem, BlogPost } from './types';

export const NAV_LINKS: { name: string, page: Page }[] = [
    { name: 'Home', page: 'home' },
    { name: 'About', page: 'about' },
    { name: 'Resume', page: 'resume' },
    { name: 'Works', page: 'works' },
    { name: 'Blog', page: 'blog' },
    { name: 'Contact', page: 'contact' },
];

export const ICONS = {
    arrowRight: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
    twitter: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.223.085a4.924 4.924 0 004.6 3.419A9.9 9.9 0 010 17.54a13.94 13.94 0 007.548 2.212c9.142 0 14.307-7.48 14.307-14.305 0-.218-.005-.436-.013-.652a10.11 10.11 0 002.488-2.548l-.001-.001z"/></svg>,
    github: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>,
    linkedin: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>,
    dribbble: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12c6.627 0 12-5.373 12-12S18.627 0 12 0zm6.533 16.143c-.426 1.48-1.84 2.9-3.76 3.328-1.393.308-3.923.1-6.27-.754-2.58-1.02-4.99-.48-5.38.3C3.076 19.06 4.88 20 7.15 20c3.15 0 5.02-1.127 6.43-2.67 1.13-1.24 2.94-3.14 2.94-6.49 0-2.31-1.31-3.66-1.31-3.66s3.04-1.16 3.12-.91c.08.25-1.22 3.12-1.22 3.12s1.86.35 2.37.91c.51.56.02 2.35-.45 3.15zM8.34 3.367c1.33-1.61 3.52-2.367 5.08-2.367 2.11 0 3.73.86 4.38 2.05-.17.02-3.53.68-5.36 3.63-2.04 3.28-4.52 7.55-7.94 8.52-.8.23-1.38.08-1.7-.22-.32-.3-.1-.9.2-1.55 1.07-2.31 4.28-7.75 5.34-9.98zm-2.07 13.58C7.15 16.5 7.5 16 8 16c.5 0 .85.5 1.16 1.05.31.55.43 1.02.13 1.32s-.88.45-1.38.45c-.5 0-1.1-.2-1.28-.47s-.07-.65.37-.9z"/></svg>,
    menu: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>,
    close: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
    serviceUiUx: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.25 10.25L12 15.5l-5.25-5.25" strokeLinecap="round" strokeLinejoin="round"></path><path d="M12 2.75v12.75" strokeLinecap="round" strokeLinejoin="round"></path><path d="M21.25 12a9.25 9.25 0 11-18.5 0 9.25 9.25 0 0118.5 0z"></path></svg>,
    serviceWebDesign: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9.75 10.75L12 8.5l2.25 2.25" strokeLinecap="round" strokeLinejoin="round"></path><path d="M12 12.5v-4" strokeLinecap="round" strokeLinejoin="round"></path><path d="M4.75 6.75h14.5" strokeLinecap="round" strokeLinejoin="round"></path><path d="M4.75 17.25h14.5" strokeLinecap="round" strokeLinejoin="round"></path><path d="M12 21.25a9.25 9.25 0 110-18.5 9.25 9.25 0 010 18.5z"></path></svg>,
    serviceAppDesign: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16.25 4.75h-8.5a2 2 0 00-2 2v10.5a2 2 0 002 2h8.5a2 2 0 002-2V6.75a2 2 0 00-2-2z" strokeLinecap="round" strokeLinejoin="round"></path><path d="M12 16.25a.5.5 0 100-1 .5.5 0 000 1z"></path></svg>,
    serviceGraphicDesign: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2.75a9.25 9.25 0 100 18.5 9.25 9.25 0 000-18.5z" strokeLinecap="round" strokeLinejoin="round"></path><path d="M12 2.75c-2.94 0-5.46 3.32-6.19 7.75h12.38c-.73-4.43-3.25-7.75-6.19-7.75z"></path><path d="M18.19 10.5H5.81c.73 4.43 3.25 7.75 6.19 7.75s5.46-3.32 6.19-7.75z"></path></svg>,
    calendar: <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 2v4" strokeLinecap="round" strokeLinejoin="round"></path><path d="M16 2v4" strokeLinecap="round" strokeLinejoin="round"></path><rect x="3" y="4" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round"></rect><path d="M3 10h18" strokeLinecap="round" strokeLinejoin="round"></path></svg>,
    folder: <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 11v6c0 2-1 3-3 3H5c-2 0-3-1-3-3V7c0-2 1-3 3-3h1" strokeLinecap="round" strokeLinejoin="round"></path><path d="M22 11.05H12.28c-.47 0-.92-.22-1.2-.59l-1.38-1.83c-.28-.37-.73-.59-1.2-.59H5c-2 0-3 1-3 3" strokeLinecap="round" strokeLinejoin="round"></path></svg>,
    mail: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>,
    phone: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>,
    location: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
}

export const CREDENTIALS: Credential[] = [
    { value: '10+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Completed' },
];

export const SERVICES: Service[] = [
    { icon: ICONS.serviceUiUx, title: 'UI/UX Design', description: 'Crafting intuitive and beautiful user interfaces.' },
    { icon: ICONS.serviceWebDesign, title: 'Web Design', description: 'Creating stunning and responsive websites.' },
    { icon: ICONS.serviceAppDesign, title: 'App Design', description: 'Designing engaging mobile application experiences.' },
    { icon: ICONS.serviceGraphicDesign, title: 'Graphic Design', description: 'Visual storytelling through impactful graphics.' },
];

export const WORKS: WorkProject[] = [
    { id: 1, title: 'Agency Website', category: 'Web Design', imageUrl: 'https://picsum.photos/seed/work1/400/400' },
    { id: 2, title: 'Portfolio Website', category: 'Web Design', imageUrl: 'https://picsum.photos/seed/work2/400/400' },
    { id: 3, title: 'E-commerce App', category: 'App Design', imageUrl: 'https://picsum.photos/seed/work3/400/400' },
    { id: 4, title: 'Branding Project', category: 'Graphic Design', imageUrl: 'https://picsum.photos/seed/work4/400/400' },
    { id: 5, title: 'SaaS Dashboard', category: 'Web Design', imageUrl: 'https://picsum.photos/seed/work5/400/400' },
    { id: 6, title: 'Mobile Game UI', category: 'App Design', imageUrl: 'https://picsum.photos/seed/work6/400/400' },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        imageUrl: 'https://picsum.photos/seed/person1/100/100',
        text: 'David was a pleasure to work with. He is a true professional and delivered an outstanding result. I would highly recommend him.',
        author: 'Paige Turner',
        role: 'CEO, Company A',
    },
    {
        imageUrl: 'https://picsum.photos/seed/person2/100/100',
        text: "The final product exceeded our expectations. The design is modern, intuitive, and beautiful. We've seen a significant increase in user engagement.",
        author: 'Mark O\'Polo',
        role: 'Project Manager, Company B',
    },
];

export const RESUME_EDUCATION: ResumeItem[] = [
    {
        period: '2010 - 2012',
        institution: 'Stanford University',
        title: 'Master of Science in Computer Science',
        description: 'Focused on Human-Computer Interaction and AI. Published a paper on intuitive user interface design principles.'
    },
    {
        period: '2006 - 2010',
        institution: 'University of California, Berkeley',
        title: 'Bachelor of Arts in Design',
        description: 'Graduated with honors. Specialization in graphic design and web design fundamentals.'
    }
];

export const RESUME_EXPERIENCE: ResumeItem[] = [
    {
        period: '2018 - Present',
        institution: 'Google LLC',
        title: 'Senior UI/UX Designer',
        description: 'Leading design for key product features, mentoring junior designers, and collaborating with cross-functional teams to deliver user-centered solutions.'
    },
    {
        period: '2012 - 2018',
        institution: 'Microsoft',
        title: 'Web Developer & UI Designer',
        description: 'Developed and maintained several public-facing websites. Contributed to the design system and improved frontend performance by 30%.'
    }
];

export const BLOG_POSTS: BlogPost[] = [
    {
        id: 1,
        date: '03 May 2024',
        category: 'UI/UX Design',
        title: 'The 10 Best UI/UX Design Books, According to Designers',
        content: 'Discover the essential books that top designers recommend for mastering UI/UX principles. This curated list covers everything from foundational theories to practical application, helping you elevate your design skills and thinking. Whether you are a beginner or a seasoned professional, these reads offer invaluable insights into creating user-centered and impactful digital experiences. Dive in to explore timeless classics and modern masterpieces that will shape your design career.',
        imageUrl: 'https://picsum.photos/seed/blog1/600/400'
    },
    {
        id: 2,
        date: '28 Apr 2024',
        category: 'Web Development',
        title: 'Top 5 JavaScript Frameworks to Learn in 2024',
        content: 'The JavaScript ecosystem is constantly evolving. In this post, we explore the top 5 frameworks that are shaping the future of web development. From React\'s declarative components to Vue\'s progressive framework and the rise of Svelte, we break down the pros and cons of each. This guide will help you decide which framework best fits your project needs and career goals in the dynamic world of web development.',
        imageUrl: 'https://picsum.photos/seed/blog2/600/400'
    },
    {
        id: 3,
        date: '15 Apr 2024',
        category: 'Graphic Design',
        title: 'A Guide to Mastering Color Theory in Your Designs',
        content: 'Color is a powerful tool in a designer\'s arsenal. This comprehensive guide breaks down the fundamentals of color theory, including the color wheel, harmony, and context. Learn how to use color to evoke emotion, create visual hierarchy, and build a strong brand identity. With practical tips and inspiring examples, you\'ll gain the confidence to make informed color choices that make your designs stand out.',
        imageUrl: 'https://picsum.photos/seed/blog3/600/400'
    }
];
