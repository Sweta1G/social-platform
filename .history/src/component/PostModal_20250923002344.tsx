import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Image, Video, Type } from 'lucide-react';
import { Post } from '../types';

interface PostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (post: Omit<Post, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
  initialContent?: string;
  editingPost?: any;
}

export const PostModal: React.FC<PostModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  initialContent = '', 
  editingPost 
}) => {
  const [content, setContent] = useState(initialContent);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['twitter']);
  const [scheduledFor, setScheduledFor] = useState('');
  const [postType, setPostType] = useState<'dynamic' | 'static'>('dynamic');

  // Load editing post data when modal opens
  useEffect(() => {
    if (isOpen) {
      if (editingPost) {
        setContent(editingPost.content || '');
        setSelectedPlatforms(editingPost.platforms || ['twitter']);
        setScheduledFor(editingPost.scheduledFor ? new Date(editingPost.scheduledFor).toISOString().slice(0, 16) : '');
        setPostType(editingPost.type || 'dynamic');
      } else {
        setContent(initialContent);
        setSelectedPlatforms(['twitter']);
        setScheduledFor('');
        setPostType('dynamic');
      }
    }
  }, [isOpen, editingPost, initialContent]);

  const platforms = [
    { id: 'twitter', name: 'Twitter', color: 'bg-blue-500' },
    { id: 'linkedin', name: 'LinkedIn', color: 'bg-blue-700' },
    { id: 'instagram', name: 'Instagram', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
  ];

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleSave = () => {
    if (!content || !scheduledFor || selectedPlatforms.length === 0) return;

    const post: Omit<Post, 'id' | 'userId' | 'createdAt' | 'updatedAt'> = {
      content,
      platforms: selectedPlatforms,
      scheduledFor: new Date(scheduledFor).toISOString(),
      status: 'scheduled',
      type: postType,
    };

    onSave(post);
    onClose();
    
    // Reset form
    setContent('');
    setSelectedPlatforms(['twitter']);
    setScheduledFor('');
    setPostType('dynamic');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-2xl mx-4 max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            {editingPost ? 'Edit Post' : 'Schedule New Post'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Content Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Post Type</label>
            <div className="flex space-x-4">
              <button
                onClick={() => setPostType('dynamic')}
                className={`flex items-center px-4 py-2 rounded-lg border transition-colors ${
                  postType === 'dynamic'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Type className="w-4 h-4 mr-2" />
                Dynamic (Interactive)
              </button>
              <button
                onClick={() => setPostType('static')}
                className={`flex items-center px-4 py-2 rounded-lg border transition-colors ${
                  postType === 'static'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Image className="w-4 h-4 mr-2" />
                Static (Visual)
              </button>
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Write your post content here..."
            />
            <p className="text-sm text-gray-500 mt-1">{content.length} characters</p>
          </div>

          {/* Platforms */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Platforms</label>
            <div className="space-y-2">
              {platforms.map((platform) => (
                <label key={platform.id} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedPlatforms.includes(platform.id)}
                    onChange={() => togglePlatform(platform.id)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className={`w-4 h-4 rounded ml-3 mr-2 ${platform.color}`}></div>
                  <span className="text-sm text-gray-700">{platform.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Schedule */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Schedule For
            </label>
            <input
              type="datetime-local"
              value={scheduledFor}
              onChange={(e) => setScheduledFor(e.target.value)}
              min={new Date().toISOString().slice(0, 16)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Media Upload (placeholder) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Media (Optional)</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <div className="flex items-center justify-center space-x-2 text-gray-500">
                <Image className="w-5 h-5" />
                <Video className="w-5 h-5" />
              </div>
              <p className="text-sm text-gray-600 mt-2">Click to upload images or videos</p>
              <p className="text-xs text-gray-500">PNG, JPG, GIF, MP4 up to 10MB</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!content || !scheduledFor || selectedPlatforms.length === 0}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {editingPost ? 'Update Post' : 'Schedule Post'}
          </button>
        </div>
      </div>
    </div>
  );
};