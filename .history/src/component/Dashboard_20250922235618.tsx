import React, { useState, useEffect } from 'react';import React, { useState, useEffect } from 'react';

import { PostModal } from './PostModal';import { PostModal } from './PostModal';

import { Plus, TrendingUp, Users, Calendar, MessageSquare } from 'lucide-react';import { Plus, TrendingUp, Users, Calendar, MessageSquare } from 'lucide-react';

import { useAuth } from '../contexts/AuthContext';import { useAuth } from '../contexts/AuthContext';

import { api } from '../utils/api';import { api } from '../utils/api';

import type { Post } from '../types';import type { Post } from '../types';



interface DashboardStats {  const formatDate = (dateString: string) => {

  totalPosts: number;    return new Date(dateString).toLocaleDateString('en-US', {

  totalViews: number;      month: 'short',

  engagement: number;      day: 'numeric',

  scheduledPosts: number;      hour: '2-digit',

}      minute: '2-digit'

    });

interface DashboardProps {  };

  onNavigate?: (page: string) => void;

}  const getStatusColor = (status: string) => {

    switch (status) {

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {      case 'published': return 'bg-green-100 text-green-800';

  const { user } = useAuth();      case 'scheduled': return 'bg-blue-100 text-blue-800';

  const [isModalOpen, setIsModalOpen] = useState(false);      case 'draft': return 'bg-gray-100 text-gray-800';

  const [posts, setPosts] = useState<Post[]>([]);      default: return 'bg-gray-100 text-gray-800';

  const [stats, setStats] = useState<DashboardStats>({    }

    totalPosts: 0,  };

    totalViews: 0,

    engagement: 0,  const statsCards = [

    scheduledPosts: 0    { label: 'Total Posts', value: stats.totalPosts.toString(), change: '+12%', icon: MessageSquare, color: 'text-blue-600' },

  });    { label: 'Engagement Rate', value: `${stats.engagement}%`, change: '+0.8%', icon: TrendingUp, color: 'text-green-600' },

  const [loading, setLoading] = useState(true);    { label: 'Total Views', value: stats.totalViews.toLocaleString(), change: '+25%', icon: Users, color: 'text-purple-600' },

    { label: 'Scheduled Posts', value: stats.scheduledPosts.toString(), change: `+${stats.scheduledPosts}`, icon: Calendar, color: 'text-orange-600' },

  useEffect(() => {  ];

    fetchDashboardData();

  }, []);  if (loading) {

    return (

  const fetchDashboardData = async () => {      <div className="flex items-center justify-center h-96">

    try {        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>

      setLoading(true);      </div>

      const postsResponse = await api.getPosts();    );

        }

      setPosts(postsResponse.data || []);

        return (

      // Calculate stats from posts    <div className="space-y-6">

      const totalPosts = postsResponse.data?.length || 0;      {/* Header */}

      const scheduledPosts = postsResponse.data?.filter((post: Post) =>       <div className="flex justify-between items-center">

        new Date(post.scheduledFor || '') > new Date()        <div>

      ).length || 0;          <h1 className="text-3xl font-bold text-gray-900">

                  Welcome back, {user?.name || 'User'}!

      setStats({          </h1>

        totalPosts,          <p className="text-gray-600 mt-1">Here's what's happening with your social media.</p>

        totalViews: totalPosts * 150, // Mock calculation        </div>

        engagement: Math.round(totalPosts * 0.05 * 100) / 100, // Mock engagement rate        <button

        scheduledPosts          onClick={() => setIsModalOpen(true)}

      });          className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"

    } catch (error) {        >

      console.error('Failed to fetch dashboard data:', error);          <Plus className="w-5 h-5 mr-2" />

      // Set mock data on error          Create Post

      setStats({        </button>

        totalPosts: 24,      </div>

        totalViews: 1234,

        engagement: 3.2,      {/* Stats Grid */}

        scheduledPosts: 7      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

      });        {statsCards.map((stat) => {

    } finally {          const Icon = stat.icon;

      setLoading(false);          return (

    }            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">

  };              <div className="flex items-center justify-between">

                <div>

  const handlePostSave = async (postData: Omit<Post, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>

    try {                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>

      await api.createPost(postData);                  <p className={`text-sm font-medium mt-1 ${stat.color}`}>{stat.change}</p>

      await fetchDashboardData(); // Refresh dashboard data                </div>

      setIsModalOpen(false);                <div className={`p-3 rounded-lg bg-gray-50`}>

    } catch (error) {                  <Icon className={`w-6 h-6 ${stat.color}`} />

      console.error('Failed to create post:', error);                </div>

    }              </div>

  };            </div>

          );

  const formatDate = (dateString: string) => {        })}

    return new Date(dateString).toLocaleDateString('en-US', {      </div>

      month: 'short',

      day: 'numeric',      {/* Recent Activity */}

      hour: '2-digit',      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

      minute: '2-digit'        {/* Recent Posts */}

    });        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">

  };          <div className="flex justify-between items-center mb-4">

            <h3 className="text-lg font-semibold text-gray-900">Recent Posts</h3>

  const getStatusColor = (status: string) => {            {onNavigate && (

    switch (status) {              <button

      case 'published': return 'bg-green-100 text-green-800';                onClick={() => onNavigate('calendar')}

      case 'scheduled': return 'bg-blue-100 text-blue-800';                className="text-blue-600 text-sm font-medium hover:text-blue-700"

      case 'draft': return 'bg-gray-100 text-gray-800';              >

      default: return 'bg-gray-100 text-gray-800';                View All

    }              </button>

  };            )}

          </div>

  const statsCards = [          <div className="space-y-4">

    { label: 'Total Posts', value: stats.totalPosts.toString(), change: '+12%', icon: MessageSquare, color: 'text-blue-600' },            {posts.length === 0 ? (

    { label: 'Engagement Rate', value: `${stats.engagement}%`, change: '+0.8%', icon: TrendingUp, color: 'text-green-600' },              <div className="text-center py-8">

    { label: 'Total Views', value: stats.totalViews.toLocaleString(), change: '+25%', icon: Users, color: 'text-purple-600' },                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />

    { label: 'Scheduled Posts', value: stats.scheduledPosts.toString(), change: `+${stats.scheduledPosts}`, icon: Calendar, color: 'text-orange-600' },                <p className="text-gray-500">No posts yet. Create your first post to get started!</p>

  ];              </div>

            ) : (

  if (loading) {              posts.slice(0, 3).map((post) => (

    return (                <div key={post.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">

      <div className="flex items-center justify-center h-96">                  <p className="text-gray-900 font-medium mb-2 line-clamp-2">{post.content}</p>

        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>                  <div className="flex items-center justify-between text-sm">

      </div>                    <div className="flex items-center space-x-3">

    );                      {post.platforms.map((platform: string) => (

  }                        <span key={platform} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">

                          {platform.charAt(0).toUpperCase() + platform.slice(1)}

  return (                        </span>

    <div className="space-y-6">                      ))}

      {/* Header */}                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>

      <div className="flex justify-between items-center">                        {post.status}

        <div>                      </span>

          <h1 className="text-3xl font-bold text-gray-900">                    </div>

            Welcome back, {user?.name || 'User'}!                    <span className="text-gray-500">

          </h1>                      {post.scheduledFor 

          <p className="text-gray-600 mt-1">Here's what's happening with your social media.</p>                        ? formatDate(post.scheduledFor)

        </div>                        : formatDate(post.createdAt)

        <button                      }

          onClick={() => setIsModalOpen(true)}                    </span>

          className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"                  </div>

        >                </div>

          <Plus className="w-5 h-5 mr-2" />              ))

          Create Post            )}

        </button>          </div>

      </div>        </div>



      {/* Stats Grid */}        {/* Connected Accounts */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">

        {statsCards.map((stat) => {          <div className="flex justify-between items-center mb-4">

          const Icon = stat.icon;            <h3 className="text-lg font-semibold text-gray-900">Connected Accounts</h3>

          return (            {onNavigate && (

            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">              <button

              <div className="flex items-center justify-between">                onClick={() => onNavigate('settings')}

                <div>                className="text-blue-600 text-sm font-medium hover:text-blue-700"

                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>              >

                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>                Manage

                  <p className={`text-sm font-medium mt-1 ${stat.color}`}>{stat.change}</p>              </button>

                </div>            )}

                <div className={`p-3 rounded-lg bg-gray-50`}>          </div>

                  <Icon className={`w-6 h-6 ${stat.color}`} />          <div className="space-y-3">

                </div>            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">

              </div>              <div className="flex items-center">

            </div>                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">

          );                  <span className="text-white text-xs font-bold">T</span>

        })}                </div>

      </div>                <span className="ml-3 font-medium text-gray-900">Twitter</span>

              </div>

      {/* Recent Activity */}              <span className="text-gray-400 text-sm">Setup Required</span>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">            </div>

        {/* Recent Posts */}            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">              <div className="flex items-center">

          <div className="flex justify-between items-center mb-4">                <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">

            <h3 className="text-lg font-semibold text-gray-900">Recent Posts</h3>                  <span className="text-white text-xs font-bold">L</span>

            {onNavigate && (                </div>

              <button                <span className="ml-3 font-medium text-gray-900">LinkedIn</span>

                onClick={() => onNavigate('calendar')}              </div>

                className="text-blue-600 text-sm font-medium hover:text-blue-700"              <span className="text-gray-400 text-sm">Setup Required</span>

              >            </div>

                View All            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">

              </button>              <div className="flex items-center">

            )}                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">

          </div>                  <span className="text-white text-xs font-bold">I</span>

          <div className="space-y-4">                </div>

            {posts.length === 0 ? (                <span className="ml-3 font-medium text-gray-900">Instagram</span>

              <div className="text-center py-8">              </div>

                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />              <span className="text-gray-400 text-sm">Setup Required</span>

                <p className="text-gray-500">No posts yet. Create your first post to get started!</p>            </div>

              </div>          </div>

            ) : (        </div>

              posts.slice(0, 3).map((post) => (      </div>

                <div key={post.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">

                  <p className="text-gray-900 font-medium mb-2 line-clamp-2">{post.content}</p>      {/* Post Modal */}

                  <div className="flex items-center justify-between text-sm">      <PostModal 

                    <div className="flex items-center space-x-3">        isOpen={isModalOpen} 

                      {post.platforms.map((platform: string) => (        onClose={() => setIsModalOpen(false)}

                        <span key={platform} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">        onSave={handlePostSave}

                          {platform.charAt(0).toUpperCase() + platform.slice(1)}      />

                        </span>    </div>

                      ))}  );

                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>};

                        {post.status}

                      </span>  const formatDate = (dateString: string) => {

                    </div>    return new Date(dateString).toLocaleDateString('en-US', {

                    <span className="text-gray-500">      month: 'short',

                      {post.scheduledFor       day: 'numeric',

                        ? formatDate(post.scheduledFor)      hour: '2-digit',

                        : formatDate(post.createdAt)      minute: '2-digit'

                      }    });

                    </span>  };

                  </div>

                </div>  const getStatusColor = (status: string) => {

              ))    switch (status) {

            )}      case 'published': return 'bg-green-100 text-green-800';

          </div>      case 'scheduled': return 'bg-blue-100 text-blue-800';

        </div>      case 'draft': return 'bg-gray-100 text-gray-800';

      default: return 'bg-gray-100 text-gray-800';

        {/* Connected Accounts */}    }

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">  };

          <div className="flex justify-between items-center mb-4">

            <h3 className="text-lg font-semibold text-gray-900">Connected Accounts</h3>  const statsCards = [

            {onNavigate && (    { label: 'Total Posts', value: stats.totalPosts.toString(), change: '+12%', icon: MessageSquare, color: 'text-blue-600' },

              <button    { label: 'Engagement Rate', value: `${stats.engagement}%`, change: '+0.8%', icon: TrendingUp, color: 'text-green-600' },

                onClick={() => onNavigate('settings')}    { label: 'Total Views', value: stats.totalViews.toLocaleString(), change: '+25%', icon: Users, color: 'text-purple-600' },

                className="text-blue-600 text-sm font-medium hover:text-blue-700"    { label: 'Scheduled Posts', value: stats.scheduledPosts.toString(), change: `+${stats.scheduledPosts}`, icon: Calendar, color: 'text-orange-600' },

              >  ];

                Manage

              </button>  if (loading) {

            )}    return (

          </div>      <div className="flex items-center justify-center h-96">

          <div className="space-y-3">        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>

            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">      </div>

              <div className="flex items-center">    );

                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">  }

                  <span className="text-white text-xs font-bold">T</span>

                </div>  return (

                <span className="ml-3 font-medium text-gray-900">Twitter</span>    <div className="space-y-6">

              </div>      {/* Header */}

              <span className="text-gray-400 text-sm">Setup Required</span>      <div className="flex justify-between items-center">

            </div>        <div>

            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">          <h1 className="text-3xl font-bold text-gray-900">

              <div className="flex items-center">            Welcome back, {user?.name || 'User'}!

                <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">          </h1>

                  <span className="text-white text-xs font-bold">L</span>          <p className="text-gray-600 mt-1">Here's what's happening with your social media.</p>

                </div>        </div>

                <span className="ml-3 font-medium text-gray-900">LinkedIn</span>        <button

              </div>          onClick={() => setIsModalOpen(true)}

              <span className="text-gray-400 text-sm">Setup Required</span>          className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"

            </div>        >

            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">          <Plus className="w-5 h-5 mr-2" />

              <div className="flex items-center">          Create Post

                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">        </button>

                  <span className="text-white text-xs font-bold">I</span>      </div>

                </div>

                <span className="ml-3 font-medium text-gray-900">Instagram</span>      {/* Stats Grid */}

              </div>      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

              <span className="text-gray-400 text-sm">Setup Required</span>        {statsCards.map((stat) => {

            </div>          const Icon = stat.icon;

          </div>          return (

        </div>            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">

      </div>              <div className="flex items-center justify-between">

                <div>

      {/* Post Modal */}                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>

      <PostModal                   <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>

        isOpen={isModalOpen}                   <p className={`text-sm font-medium mt-1 ${stat.color}`}>{stat.change}</p>

        onClose={() => setIsModalOpen(false)}                </div>

        onSave={handlePostSave}                <div className={`p-3 rounded-lg bg-gray-50`}>

      />                  <Icon className={`w-6 h-6 ${stat.color}`} />

    </div>                </div>

  );              </div>

};            </div>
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