export interface Post {
  _id?: string;
  userId: string;
  content: string;
  platforms: string[];
  scheduledFor: string;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  type?: 'dynamic' | 'static';
  createdAt?: string;
  updatedAt?: string;
  publishedUrls?: { [platform: string]: string };
  automationResults?: {
    platform: string;
    success: boolean;
    postId?: string;
    url?: string;
    error?: string;
    timestamp: string;
  }[];
}

export interface SocialMediaCredentials {
  twitter?: {
    apiKey: string;
    apiSecret: string;
    accessToken: string;
    accessTokenSecret: string;
  };
  linkedin?: {
    clientId: string;
    clientSecret: string;
    accessToken: string;
  };
  instagram?: {
    accessToken: string;
    userId: string;
  };
}

export interface AutomationLog {
  _id?: string;
  postId: string;
  platform: string;
  status: 'pending' | 'success' | 'failed' | 'retry';
  attempt: number;
  error?: string;
  response?: any;
  timestamp: string;
}