import { useState, useEffect } from 'react';
import { Post } from '../types';

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching posts - replace with actual Supabase query
    const fetchPosts = async () => {
      try {
        // Mock posts for demo
        const mockPosts: Post[] = [
          {
            id: '1',
            userId: '1',
            content: 'Exciting news! Our AI-powered content creation is now live! 🚀',
            platforms: ['twitter', 'linkedin'],
            scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            status: 'scheduled',
            type: 'dynamic',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          {
            id: '2',
            userId: '1',
            content: 'Tips for better social media engagement: 1) Post consistently 2) Engage with your audience 3) Use relevant hashtags',
            platforms: ['linkedin'],
            scheduledFor: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
            status: 'scheduled',
            type: 'static',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        ];
        setPosts(mockPosts);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const createPost = async (postData: Omit<Post, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    const newPost: Post = {
      ...postData,
      id: Date.now().toString(),
      userId: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setPosts(prev => [...prev, newPost]);
    return newPost;
  };

  const updatePost = async (id: string, updates: Partial<Post>) => {
    setPosts(prev => 
      prev.map(post => 
        post.id === id 
          ? { ...post, ...updates, updatedAt: new Date().toISOString() }
          : post
      )
    );
  };

  const deletePost = async (id: string) => {
    setPosts(prev => prev.filter(post => post.id !== id));
  };

  return { posts, loading, createPost, updatePost, deletePost };
};