import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import defaultCategories from '@/data/categories.json';
import defaultTools from '@/data/tools.json';

export type Category = {
    id: string;
    name: string;
    description: string;
};

export type ToolInfo = {
    id: string;
    name: string;
    categoryId: string;
    description: string;
    icon: string;
};

export type BlogPost = {
    id: string;
    title: string;
    author: string;
    publishDate: string;
    content: string;
    tags: string[];
    status: 'published' | 'draft';
};

interface ToolStackState {
    categories: Category[];
    tools: ToolInfo[];
    blogPosts: BlogPost[];

    // Actions
    addTool: (tool: ToolInfo) => void;
    updateTool: (tool: ToolInfo) => void;
    deleteTool: (id: string) => void;

    addBlogPost: (post: BlogPost) => void;
    updateBlogPost: (post: BlogPost) => void;
    deleteBlogPost: (id: string) => void;

    importData: (data: string) => void;
}

export const useStore = create<ToolStackState>()(
    persist(
        (set) => ({
            categories: defaultCategories,
            tools: defaultTools,
            blogPosts: [],

            addTool: (tool) => set((state) => ({ tools: [...state.tools, tool] })),
            updateTool: (tool) =>
                set((state) => ({
                    tools: state.tools.map((t) => (t.id === tool.id ? tool : t)),
                })),
            deleteTool: (id) =>
                set((state) => ({ tools: state.tools.filter((t) => t.id !== id) })),

            addBlogPost: (post) => set((state) => ({ blogPosts: [...state.blogPosts, post] })),
            updateBlogPost: (post) =>
                set((state) => ({
                    blogPosts: state.blogPosts.map((p) => (p.id === post.id ? post : p)),
                })),
            deleteBlogPost: (id) =>
                set((state) => ({ blogPosts: state.blogPosts.filter((p) => p.id !== id) })),

            importData: (dataStr) => {
                try {
                    const parsed = JSON.parse(dataStr);
                    set({
                        categories: parsed.categories || defaultCategories,
                        tools: parsed.tools || defaultTools,
                        blogPosts: parsed.blogPosts || [],
                    });
                } catch (error) {
                    console.error('Failed to import data', error);
                }
            },
        }),
        {
            name: 'toolstack-storage',
            merge: (persistedState: any, currentState: ToolStackState) => {
                const newTools = [...(persistedState.tools || [])];
                const newCategories = [...(persistedState.categories || [])];

                // Merge missing default tools
                defaultTools.forEach(dt => {
                    if (!newTools.find(t => t.id === dt.id)) newTools.push(dt);
                });

                // Merge missing default categories
                defaultCategories.forEach(dc => {
                    if (!newCategories.find(c => c.id === dc.id)) newCategories.push(dc);
                });

                return {
                    ...currentState,
                    ...persistedState,
                    tools: newTools,
                    categories: newCategories
                };
            }
        }
    )
);
