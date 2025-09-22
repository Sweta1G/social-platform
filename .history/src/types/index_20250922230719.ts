export interface User {
  id: string;
  email: string;
  name: string;
  businessInfo?: BusinessInfo;
  connectedAccounts: ConnectedAccount[];
  createdAt: string;
}

export interface BusinessInfo {
  name: string;
  industry: string;
  targetAudience: string;
  brandVoice: string;
  keyValues: string[];
  goals: string[];
}

export interface ConnectedAccount {
  id: string;
  platform: 'twitter' | 'linkedin' | 'instagram';
  username: string;
  isActive: boolean;
  accessToken?: string;
  connectedAt: string;
}

export interface Post {
  id: string;
  userId: string;
  content: string;
  mediaUrls?: string[];
  platforms: string[];
  scheduledFor: string;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  type: 'dynamic' | 'static';
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ContentSuggestion {
  id: string;
  type: 'text' | 'image' | 'video';
  content: string;
  platforms: string[];
  suggestedTime?: string;
}