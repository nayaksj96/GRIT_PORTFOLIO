
import React, { useState } from 'react';
import Card from '../ui/Card';
import { BLOG_POSTS, ICONS } from '../../constants';
import { BlogPost } from '../../types';

const BlogForm: React.FC<{
    post: Partial<BlogPost> | null;
    onSave: (post: BlogPost) => void;
    onCancel: () => void;
}> = ({ post, onSave, onCancel }) => {
    const [title, setTitle] = useState(post?.title || '');
    const [category, setCategory] = useState(post?.category || 'UI/UX Design');
    const [content, setContent] = useState(post?.content || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newPost: BlogPost = {
            id: post?.id || Date.now(),
            title,
            category,
            content,
            date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
            imageUrl: post?.imageUrl || `https://picsum.photos/seed/${Date.now()}/600/400`,
        };
        onSave(newPost);
    };

    return (
        <Card className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-[#1f1f1f] border border-[#383838] rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
                <h2 className="text-2xl font-bold mb-6">{post ? 'Edit Post' : 'Create New Post'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-neutral-300 mb-1">Title</label>
                        <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="w-full bg-neutral-800 border border-neutral-600 rounded-lg px-4 py-2 text-white focus:ring-lime-400 focus:border-lime-400" />
                    </div>
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-neutral-300 mb-1">Category</label>
                        <select id="category" value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-neutral-800 border border-neutral-600 rounded-lg px-4 py-2 text-white focus:ring-lime-400 focus:border-lime-400">
                            <option>UI/UX Design</option>
                            <option>Web Development</option>
                            <option>Graphic Design</option>
                            <option>Productivity</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="content" className="block text-sm font-medium text-neutral-300 mb-1">Content</label>
                        <textarea id="content" value={content} onChange={e => setContent(e.target.value)} rows={8} required className="w-full bg-neutral-800 border border-neutral-600 rounded-lg px-4 py-2 text-white focus:ring-lime-400 focus:border-lime-400"></textarea>
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onCancel} className="px-6 py-2 rounded-full text-neutral-300 hover:bg-neutral-700 transition-colors">Cancel</button>
                        <button type="submit" className="px-6 py-2 rounded-full bg-lime-400 text-black font-bold hover:bg-lime-500 transition-colors">Save Post</button>
                    </div>
                </form>
            </div>
        </Card>
    );
};


const BlogPage: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

    const handleCreate = () => {
        setEditingPost(null);
        setIsFormVisible(true);
    };

    const handleEdit = (post: BlogPost) => {
        setEditingPost(post);
        setIsFormVisible(true);
    };

    const handleDelete = (id: number) => {
        if(window.confirm('Are you sure you want to delete this post?')){
            setPosts(prev => prev.filter(p => p.id !== id));
        }
    };

    const handleSave = (post: BlogPost) => {
        if (editingPost) {
            setPosts(prev => prev.map(p => p.id === post.id ? post : p));
        } else {
            setPosts(prev => [post, ...prev]);
        }
        setIsFormVisible(false);
        setEditingPost(null);
    };

    return (
        <div className="space-y-6 p-4 lg:p-0">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-5xl font-extrabold text-white">My Blog</h1>
                <button onClick={handleCreate} className="px-6 py-3 rounded-full bg-lime-400 text-black font-bold hover:bg-lime-500 transition-colors">Create Post</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {posts.map(post => (
                    <Card key={post.id} className="flex flex-col">
                        <div className="h-64 mb-6 overflow-hidden rounded-2xl">
                            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="flex items-center gap-4 text-sm text-neutral-400 mb-2">
                            <span className="flex items-center gap-2"><span className="text-lime-400">{ICONS.folder}</span>{post.category}</span>
                            <span className="w-1 h-1 bg-neutral-500 rounded-full"></span>
                            <span className="flex items-center gap-2"><span className="text-lime-400">{ICONS.calendar}</span>{post.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white flex-grow">{post.title}</h3>
                        <p className="text-neutral-300 my-4 flex-grow">{post.content.substring(0, 100)}...</p>
                        <div className="flex justify-between items-center mt-4">
                            <a href="#" className="font-bold text-lime-400 flex items-center gap-2 group-hover:gap-3 transition-all">
                                Read More {ICONS.arrowRight}
                            </a>
                            <div className="flex gap-2">
                                <button onClick={() => handleEdit(post)} className="px-3 py-1 text-xs rounded bg-neutral-700 hover:bg-neutral-600">Edit</button>
                                <button onClick={() => handleDelete(post.id)} className="px-3 py-1 text-xs rounded bg-red-800 hover:bg-red-700">Delete</button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {isFormVisible && <BlogForm post={editingPost} onSave={handleSave} onCancel={() => setIsFormVisible(false)} />}
        </div>
    );
};

export default BlogPage;
