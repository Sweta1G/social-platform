import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, Edit, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { api } from '../utils/api';

interface Post {
  _id: string;
  content: string;
  platforms: string[];
  scheduledFor: string;
  status: string;
  createdAt: string;
}

interface CalendarProps {
  onCreatePost: () => void;
  onEditPost?: (post: Post) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ onCreatePost, onEditPost }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await api.getPosts();
      setPosts(response.data || []);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
      // Mock data for demo
      setPosts([
        {
          _id: '1',
          content: '🚀 Exciting product launch coming soon! Stay tuned for revolutionary features that will change how you work.',
          platforms: ['twitter', 'linkedin'],
          scheduledFor: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
          status: 'scheduled',
          createdAt: new Date().toISOString()
        },
        {
          _id: '2', 
          content: '💡 Innovation is at the heart of everything we do. Join us in shaping the future of technology!',
          platforms: ['linkedin', 'instagram'],
          scheduledFor: new Date(Date.now() + 172800000).toISOString(), // Day after tomorrow
          status: 'scheduled',
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    const endDate = new Date(lastDay);
    
    // Adjust to start from Sunday
    startDate.setDate(startDate.getDate() - startDate.getDay());
    // Adjust to end on Saturday  
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));
    
    const days = [];
    const current = new Date(startDate);
    
    while (current <= endDate) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return days;
  };

  const getPostsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return posts.filter(post => {
      const postDate = new Date(post.scheduledFor).toISOString().split('T')[0];
      return postDate === dateString;
    });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(currentDate.getMonth() - 1);
    } else {
      newDate.setMonth(currentDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'twitter': return 'bg-blue-500';
      case 'linkedin': return 'bg-blue-700';
      case 'instagram': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      default: return 'bg-gray-500';
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'twitter': return 'T';
      case 'linkedin': return 'L';
      case 'instagram': return 'I';
      default: return '?';
    }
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
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Calendar</h1>
          <p className="text-gray-600 mt-1">Schedule and manage your social media posts</p>
        </div>
        <button
          onClick={onCreatePost}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Schedule Post
        </button>
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Calendar Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          
          <h2 className="text-xl font-semibold text-gray-900">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="p-6">
          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-4 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-4">
            {days.map((day, index) => {
              const dayPosts = getPostsForDate(day);
              const isCurrentMonth = day.getMonth() === currentDate.getMonth();
              const isToday = day.toDateString() === new Date().toDateString();

              return (
                <div
                  key={index}
                  className={`min-h-32 p-3 border rounded-lg transition-colors ${
                    isCurrentMonth
                      ? 'border-gray-200 hover:border-gray-300'
                      : 'border-gray-100 bg-gray-50'
                  } ${isToday ? 'ring-2 ring-blue-500' : ''}`}
                >
                  <div className={`text-sm font-medium mb-2 ${
                    isCurrentMonth ? 'text-gray-900' : 'text-gray-400'
                  }`}>
                    {day.getDate()}
                  </div>
                  
                  <div className="space-y-1">
                    {dayPosts.map((post) => (
                      <div
                        key={post.id}
                        className={`text-xs p-2 rounded text-white truncate cursor-pointer group relative ${
                          post.type === 'dynamic'
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600'
                            : 'bg-gradient-to-r from-green-500 to-teal-600'
                        }`}
                        title={post.content}
                      >
                        <div className="truncate">{post.content}</div>
                        <div className="flex items-center mt-1">
                          {post.platforms.map((platform) => (
                            <div
                              key={platform}
                              className="w-3 h-3 bg-white bg-opacity-30 rounded-full mr-1"
                              title={platform}
                            />
                          ))}
                        </div>
                        
                        {/* Hover Actions */}
                        <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded flex items-center justify-center space-x-2">
                          <button className="p-1 hover:bg-white hover:bg-opacity-20 rounded">
                            <Edit className="w-3 h-3" />
                          </button>
                          <button className="p-1 hover:bg-white hover:bg-opacity-20 rounded">
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Post Types</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded mr-2"></div>
            <span className="text-sm text-gray-700">Dynamic Posts (Interactive/Engaging)</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-teal-600 rounded mr-2"></div>
            <span className="text-sm text-gray-700">Static Posts (Simple/Visual)</span>
          </div>
        </div>
      </div>
    </div>
  );
};