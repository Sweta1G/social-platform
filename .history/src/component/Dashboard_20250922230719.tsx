import React from 'react';
import { Calendar, MessageSquare, TrendingUp, Users } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const stats = [
    { label: 'Posts This Month', value: '24', change: '+12%', icon: Calendar, color: 'text-blue-600' },
    { label: 'Engagement Rate', value: '4.2%', change: '+0.8%', icon: TrendingUp, color: 'text-green-600' },
    { label: 'AI Conversations', value: '8', change: '+3', icon: MessageSquare, color: 'text-purple-600' },
    { label: 'Total Followers', value: '1.2K', change: '+156', icon: Users, color: 'text-orange-600' },
  ];

  const recentPosts = [
    {
      id: 1,
      content: 'Exciting news! Our AI-powered content creation is now live! 🚀',
      platform: 'Twitter',
      status: 'Published',
      engagement: '24 likes, 5 retweets',
    },
    {
      id: 2,
      content: 'Tips for better social media engagement...',
      platform: 'LinkedIn',
      status: 'Scheduled',
      scheduledFor: 'Tomorrow, 9:00 AM',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your social media.</p>
        </div>
        <button
          onClick={() => onNavigate('chatbot')}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Create Content
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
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
            <button
              onClick={() => onNavigate('calendar')}
              className="text-blue-600 text-sm font-medium hover:text-blue-700"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <p className="text-gray-900 font-medium mb-2 line-clamp-2">{post.content}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-3">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                      {post.platform}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      post.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {post.status}
                    </span>
                  </div>
                  <span className="text-gray-500">
                    {post.engagement || post.scheduledFor}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connected Accounts */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Connected Accounts</h3>
            <button
              onClick={() => onNavigate('settings')}
              className="text-blue-600 text-sm font-medium hover:text-blue-700"
            >
              Manage
            </button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">T</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">Twitter</span>
              </div>
              <span className="text-green-600 text-sm font-medium">Connected</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">L</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">LinkedIn</span>
              </div>
              <span className="text-green-600 text-sm font-medium">Connected</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">I</span>
                </div>
                <span className="ml-3 font-medium text-gray-900">Instagram</span>
              </div>
              <span className="text-gray-400 text-sm">Not Connected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};