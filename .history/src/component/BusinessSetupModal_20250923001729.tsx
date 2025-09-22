import React, { useState } from 'react';
import { X, Building2, Target, Briefcase, MessageSquare } from 'lucide-react';
import { api } from '../utils/api';

interface BusinessSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialData?: any;
}

export const BusinessSetupModal: React.FC<BusinessSetupModalProps> = ({ 
  isOpen, 
  onClose, 
  onSuccess, 
  initialData 
}) => {
  const [formData, setFormData] = useState({
    companyName: initialData?.companyName || '',
    industry: initialData?.industry || '',
    targetAudience: initialData?.targetAudience || '',
    brandVoice: initialData?.brandVoice || 'professional',
    businessDescription: initialData?.businessDescription || '',
    keyValues: initialData?.keyValues || '',
    goals: initialData?.goals || '',
    websiteUrl: initialData?.websiteUrl || '',
    socialMediaGoals: initialData?.socialMediaGoals || []
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Retail', 'Manufacturing',
    'Consulting', 'Real Estate', 'Food & Beverage', 'Entertainment', 'Non-Profit',
    'Marketing & Advertising', 'Travel & Tourism', 'Automotive', 'Other'
  ];

  const brandVoices = [
    { value: 'professional', label: 'Professional & Authoritative' },
    { value: 'friendly', label: 'Friendly & Approachable' },
    { value: 'casual', label: 'Casual & Conversational' },
    { value: 'inspiring', label: 'Inspiring & Motivational' },
    { value: 'informative', label: 'Informative & Educational' },
    { value: 'playful', label: 'Playful & Creative' }
  ];

  const socialGoalsOptions = [
    'Brand Awareness', 'Lead Generation', 'Customer Engagement', 'Thought Leadership',
    'Sales Growth', 'Community Building', 'Product Promotion', 'Recruitment'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setError('');
  };

  const handleGoalsToggle = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      socialMediaGoals: prev.socialMediaGoals.includes(goal)
        ? prev.socialMediaGoals.filter((g: string) => g !== goal)
        : [...prev.socialMediaGoals, goal]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const businessInfo = {
        name: formData.companyName,
        industry: formData.industry,
        targetAudience: formData.targetAudience,
        brandVoice: formData.brandVoice,
        description: formData.businessDescription,
        keyValues: formData.keyValues.split(',').map((v: string) => v.trim()).filter(Boolean),
        goals: formData.goals.split(',').map((g: string) => g.trim()).filter(Boolean),
        websiteUrl: formData.websiteUrl,
        socialMediaGoals: formData.socialMediaGoals
      };

      await api.saveBusinessContext({ businessInfo });
      onSuccess();
      onClose();
    } catch (error: any) {
      setError(error.message || 'Failed to save business information');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl max-h-[90vh] bg-white rounded-lg shadow-xl overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Building2 className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                Business Setup
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          <p className="text-gray-600 mt-2">
            Tell us about your business to create personalized content
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Name *
            </label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) => handleInputChange('companyName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your company name"
              required
            />
          </div>

          {/* Industry */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Industry *
            </label>
            <select
              value={formData.industry}
              onChange={(e) => handleInputChange('industry', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Select your industry</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>

          {/* Business Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Business Description *
            </label>
            <textarea
              value={formData.businessDescription}
              onChange={(e) => handleInputChange('businessDescription', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Briefly describe what your business does..."
              rows={3}
              required
            />
          </div>

          {/* Target Audience */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Audience *
            </label>
            <input
              type="text"
              value={formData.targetAudience}
              onChange={(e) => handleInputChange('targetAudience', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Small business owners, Tech professionals, Students"
              required
            />
          </div>

          {/* Brand Voice */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Brand Voice *
            </label>
            <select
              value={formData.brandVoice}
              onChange={(e) => handleInputChange('brandVoice', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              {brandVoices.map((voice) => (
                <option key={voice.value} value={voice.value}>
                  {voice.label}
                </option>
              ))}
            </select>
          </div>

          {/* Social Media Goals */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Social Media Goals
            </label>
            <div className="grid grid-cols-2 gap-3">
              {socialGoalsOptions.map((goal) => (
                <label key={goal} className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.socialMediaGoals.includes(goal)}
                    onChange={() => handleGoalsToggle(goal)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{goal}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Key Values */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Key Values
            </label>
            <input
              type="text"
              value={formData.keyValues}
              onChange={(e) => handleInputChange('keyValues', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Innovation, Quality, Customer-first, Sustainability"
            />
            <p className="text-xs text-gray-500 mt-1">Separate multiple values with commas</p>
          </div>

          {/* Website URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Website URL
            </label>
            <input
              type="url"
              value={formData.websiteUrl}
              onChange={(e) => handleInputChange('websiteUrl', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="https://www.yourcompany.com"
            />
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Saving...' : 'Save Business Info'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};