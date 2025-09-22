import React, { useState, useEffect } from 'react';
import { PostModal } from './PostModal';
import { BusinessSetupModal } from './BusinessSetupModal';
import { Plus, TrendingUp, Users, Calendar, MessageSquare, Building2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface DashboardProps {
  onNavigate?: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBusinessSetupOpen, setIsBusinessSetupOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hasBusinessInfo, setHasBusinessInfo] = useState(false);

  // Check if user has completed business setup
  useEffect(() => {
    const checkBusinessInfo = () => {
      // For now, we'll check if user has basic info, but in real implementation
      // this would come from the user profile API call
      setHasBusinessInfo(!!user?.businessInfo?.name);
    };
    
    checkBusinessInfo();
  }, [user]);

  const stats = [
    { label: 'Total Posts', value: '0', change: '+0%', icon: MessageSquare, color: 'text-blue-600' },
    { label: 'Engagement Rate', value: '0%', change: '+0%', icon: TrendingUp, color: 'text-green-600' },
    { label: 'Total Views', value: '0', change: '+0%', icon: Users, color: 'text-purple-600' },
    { label: 'Scheduled Posts', value: '0', change: '+0', icon: Calendar, color: 'text-orange-600' },
  ];

  const handlePostSave = (postData: any) => {
    console.log('Post saved:', postData);
    setIsModalOpen(false);
  };

  const handleBusinessSetupSuccess = () => {
    setHasBusinessInfo(true);
    // Refresh user data in a real app
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Business Setup Banner */}
      {!hasBusinessInfo && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Building2 className="w-8 h-8 text-blue-600" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Complete Your Business Setup
                </h3>
                <p className="text-gray-600">
                  Help our AI create better content by telling us about your business
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsBusinessSetupOpen(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Setup Now
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name || 'User'}!
          </h1>
          <p className="text-gray-600 mt-1">Here's what's happening with your social media.</p>
        </div>
        <div className="flex items-center space-x-4">
          {hasBusinessInfo && (
            <button
              onClick={() => setIsBusinessSetupOpen(true)}
              className="flex items-center px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Building2 className="w-5 h-5 mr-2" />
              Business Info
            </button>
          )}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Post
          </button>
        </div>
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
                <div className="p-3 rounded-lg bg-gray-50">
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
            <div className="text-center py-8">
              <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No posts yet. Create your first post to get started!</p>
            </div>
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

      {/* Business Setup Modal */}
      <BusinessSetupModal 
        isOpen={isBusinessSetupOpen} 
        onClose={() => setIsBusinessSetupOpen(false)}
        onSuccess={handleBusinessSetupSuccess}
      />
    </div>
  );
};