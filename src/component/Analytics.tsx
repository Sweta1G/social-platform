import React from 'react';
import { TrendingUp, Users, Heart, MessageCircle, Share, Eye } from 'lucide-react';

export const Analytics: React.FC = () => {
  const metrics = [
    { label: 'Total Reach', value: '12.4K', change: '+15.3%', icon: Eye, color: 'text-blue-600' },
    { label: 'Engagements', value: '2.1K', change: '+8.7%', icon: Heart, color: 'text-red-600' },
    { label: 'Comments', value: '328', change: '+12.1%', icon: MessageCircle, color: 'text-green-600' },
    { label: 'Shares', value: '156', change: '+23.4%', icon: Share, color: 'text-purple-600' },
  ];

  const platformPerformance = [
    { platform: 'Twitter', posts: 12, engagement: '4.2%', reach: '5.2K', color: 'bg-blue-500' },
    { platform: 'LinkedIn', posts: 8, engagement: '6.8%', reach: '3.8K', color: 'bg-blue-700' },
    { platform: 'Instagram', posts: 4, engagement: '3.1%', reach: '3.4K', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
  ];

  const topPosts = [
    {
      content: 'Exciting news! Our AI-powered content creation is now live! 🚀',
      platform: 'Twitter',
      engagement: 248,
      reach: 1820,
    },
    {
      content: 'Tips for better social media engagement: 1) Post consistently...',
      platform: 'LinkedIn',
      engagement: 156,
      reach: 1240,
    },
    {
      content: 'Behind the scenes: Our development team collaborating...',
      platform: 'Instagram',
      engagement: 89,
      reach: 980,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <TrendingUp className="w-8 h-8 mr-3 text-green-600" />
          Analytics Dashboard
        </h1>
        <p className="text-gray-600 mt-1">Track your social media performance and engagement metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{metric.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                  <p className={`text-sm font-medium mt-1 ${metric.color}`}>{metric.change}</p>
                </div>
                <div className="p-3 rounded-lg bg-gray-50">
                  <Icon className={`w-6 h-6 ${metric.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Performance */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Performance</h3>
          <div className="space-y-4">
            {platformPerformance.map((platform) => (
              <div key={platform.platform} className="border border-gray-100 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${platform.color}`}></div>
                    <span className="font-medium text-gray-900">{platform.platform}</span>
                  </div>
                  <span className="text-sm text-gray-500">{platform.posts} posts</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Engagement Rate</p>
                    <p className="font-semibold text-gray-900">{platform.engagement}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Reach</p>
                    <p className="font-semibold text-gray-900">{platform.reach}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Posts */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Posts</h3>
          <div className="space-y-4">
            {topPosts.map((post, index) => (
              <div key={index} className="border border-gray-100 rounded-lg p-4">
                <p className="text-gray-900 font-medium mb-2 line-clamp-2">{post.content}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                    {post.platform}
                  </span>
                  <div className="flex items-center space-x-4 text-gray-600">
                    <div className="flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      {post.engagement}
                    </div>
                    <div className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {post.reach}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Engagement Trends Chart Placeholder */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Engagement Trends</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Interactive chart showing engagement trends over time</p>
            <p className="text-sm text-gray-500 mt-1">Chart integration with Chart.js or similar library</p>
          </div>
        </div>
      </div>
    </div>
  );
};