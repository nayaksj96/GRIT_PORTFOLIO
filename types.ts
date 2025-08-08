
export type Page = 'home' | 'about' | 'resume' | 'works' | 'blog' | 'contact';

export interface Service {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export interface Credential {
    value: string;
    label: string;
}

export interface WorkProject {
    id: number;
    title: string;
    category: string;
    imageUrl: string;
}

export interface Testimonial {
    text: string;
    author: string;
    role: string;
    imageUrl: string;
}

export interface ResumeItem {
    period: string;
    institution: string;
    title: string;
    description: string;
}

export interface BlogPost {
    id: number;
    date: string;
    category: string;
    title: string;
    content: string;
    imageUrl: string;
}
