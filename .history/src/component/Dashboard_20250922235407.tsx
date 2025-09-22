import React, { useState, useEffect } from 'react';
import { PostModal } from './PostModal';
import { Plus, TrendingUp, Users, Calendar, MessageSquare } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../utils/api';
import type { Post } from '../types';

interface DashboardStats {
  totalPosts: number;
  totalViews: number;
  engagement: number;
  scheduledPosts: number;
}

interface DashboardProps {
  onNavigate?: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalPosts: 0,
    totalViews: 0,
    engagement: 0,
    scheduledPosts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [postsResponse] = await Promise.all([
        api.getPosts()
      ]);
      
      setPosts(postsResponse.data || []);
      
      // Calculate stats from posts
      const totalPosts = postsResponse.data?.length || 0;
      const scheduledPosts = postsResponse.data?.filter((post: Post) => 
        new Date(post.scheduledFor || '') > new Date()
      ).length || 0;
      
      setStats({
        totalPosts,
        totalViews: totalPosts * 150, // Mock calculation
        engagement: Math.round(totalPosts * 0.05 * 100) / 100, // Mock engagement rate
        scheduledPosts
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      // Set mock data on error
      setStats({
        totalPosts: 24,
        totalViews: 1234,
        engagement: 3.2,
        scheduledPosts: 7
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePostSave = async (postData: Omit<Post, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    try {
      await api.createPost(postData);
      await fetchDashboardData(); // Refresh dashboard data
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const statsCards = [
    { label: 'Total Posts', value: stats.totalPosts.toString(), change: '+12%', icon: MessageSquare, color: 'text-blue-600' },
    { label: 'Engagement Rate', value: `${stats.engagement}%`, change: '+0.8%', icon: TrendingUp, color: 'text-green-600' },
    { label: 'Total Views', value: stats.totalViews.toLocaleString(), change: '+25%', icon: Users, color: 'text-purple-600' },
    { label: 'Scheduled Posts', value: stats.scheduledPosts.toString(), change: `+${stats.scheduledPosts}`, icon: Calendar, color: 'text-orange-600' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name || 'User'}!
          </h1>
          <p className="text-gray-600 mt-1">Here's what's happening with your social media.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Post
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className={`text-sm font-medium mt-1 ${stat.color}`}>{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gray-50`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Posts</h3>
            {onNavigate && (
              <button
                onClick={() => onNavigate('calendar')}
                className="text-blue-600 text-sm font-medium hover:text-blue-700"
              >
                View All
              </button>
            )}
          </div>
          <div className="space-y-4">
            {posts.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No posts yet. Create your first post to get started!</p>
              </div>
            ) : (
              posts.slice(0, 3).map((post) => (
                <div key={post.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <p className="text-gray-900 font-medium mb-2 line-clamp-2">{post.content}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-3">
                      {post.platforms.map((platform: string) => (
                        <span key={platform} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                          {platform.charAt(0).toUpperCase() + platform.slice(1)}
                        </span>
                      ))}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                        {post.status}
                      </span>
                    </div>
                    <span className="text-gray-500">
                      {post.scheduledFor 
                        ? formatDate(post.scheduledFor)
                        : formatDate(post.createdAt)
                      }
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Connected Accounts */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Connected Accounts</h3>
            {onNavigate && (
              <button
                onClick={() => onNavigate('settings')}
                className="text-blue-600 text-sm font-medium hover:text-blue-700"
              >
                Manage
              </button>
            )}
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">T</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">Twitter</span>
              </div>
              <span className="text-gray-400 text-sm">Setup Required</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">L</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">LinkedIn</span>
              </div>
              <span className="text-gray-400 text-sm">Setup Required</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">I</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">Instagram</span>
              </div>
              <span className="text-gray-400 text-sm">Setup Required</span>
            </div>
          </div>
        </div>
      </div>

      {/* Post Modal */}
      <PostModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSave={handlePostSave}
      />
    </div>
  );
};

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const statsCards = [
    { label: 'Total Posts', value: stats.totalPosts.toString(), change: '+12%', icon: MessageSquare, color: 'text-blue-600' },
    { label: 'Engagement Rate', value: `${stats.engagement}%`, change: '+0.8%', icon: TrendingUp, color: 'text-green-600' },
    { label: 'Total Views', value: stats.totalViews.toLocaleString(), change: '+25%', icon: Users, color: 'text-purple-600' },
    { label: 'Scheduled Posts', value: stats.scheduledPosts.toString(), change: `+${stats.scheduledPosts}`, icon: Calendar, color: 'text-orange-600' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name || 'User'}!
          </h1>
          <p className="text-gray-600 mt-1">Here's what's happening with your social media.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Post
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className={`text-sm font-medium mt-1 ${stat.color}`}>{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gray-50`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Posts</h3>
            {onNavigate && (
              <button
                onClick={() => onNavigate('calendar')}
                className="text-blue-600 text-sm font-medium hover:text-blue-700"
              >
                View All
              </button>
            )}
          </div>
          <div className="space-y-4">
            {posts.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No posts yet. Create your first post to get started!</p>
              </div>
            ) : (
              posts.slice(0, 3).map((post) => (
                <div key={post._id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <p className="text-gray-900 font-medium mb-2 line-clamp-2">{post.content}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-3">
                      {post.platforms.map((platform: string) => (
                        <span key={platform} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                          {platform.charAt(0).toUpperCase() + platform.slice(1)}
                        </span>
                      ))}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                        {post.status}
                      </span>
                    </div>
                    <span className="text-gray-500">
                      {post.scheduledAt 
                        ? formatDate(post.scheduledAt)
                        : formatDate(post.createdAt)
                      }
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Connected Accounts */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Connected Accounts</h3>
            {onNavigate && (
              <button
                onClick={() => onNavigate('settings')}
                className="text-blue-600 text-sm font-medium hover:text-blue-700"
              >
                Manage
              </button>
            )}
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">T</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">Twitter</span>
              </div>
              <span className="text-gray-400 text-sm">Setup Required</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">L</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">LinkedIn</span>
              </div>
              <span className="text-gray-400 text-sm">Setup Required</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">I</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">Instagram</span>
              </div>
              <span className="text-gray-400 text-sm">Setup Required</span>
            </div>
          </div>
        </div>
      </div>

      {/* Post Modal */}
      <PostModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSubmit={handlePostCreate}
      />
    </div>
  );
};