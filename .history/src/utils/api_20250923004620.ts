const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// API utility functions
class ApiClient {
  private getAuthHeader(): Record<string, string> {
    const token = localStorage.getItem('authToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Authentication endpoints
  async register(userData: { email: string; password: string; name: string }) {
    const data = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    if (data.token) {
      localStorage.setItem('authToken', data.token);
    }
    
    return data;
  }

  async login(credentials: { email: string; password: string }) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (data.token) {
      localStorage.setItem('authToken', data.token);
    }
    
    return data;
  }

  async verifyToken() {
    return this.request('/auth/verify');
  }

  logout() {
    localStorage.removeItem('authToken');
  }

  // Posts endpoints
  async getPosts() {
    return this.request('/posts');
  }

  async createPost(postData: any) {
    return this.request('/posts', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  }

  async updatePost(postId: string, updates: any) {
    return this.request(`/posts/${postId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deletePost(postId: string) {
    return this.request(`/posts/${postId}`, {
      method: 'DELETE',
    });
  }

  async getCalendarPosts(startDate: string, endDate: string) {
    return this.request(`/posts/calendar/${startDate}/${endDate}`);
  }

  async getAnalytics() {
    return this.request('/posts/analytics');
  }

  // AI endpoints
  async generateContent(prompt: { prompt: string; platform: string; tone?: string }) {
    return this.request('/ai/generate-content', {
      method: 'POST',
      body: JSON.stringify(prompt),
    });
  }

  async saveBusinessContext(businessInfo: any) {
    return this.request('/ai/save-context', {
      method: 'POST',
      body: JSON.stringify({ businessInfo }),
    });
  }

  async getContentSuggestions(platform: string, count = 5) {
    return this.request('/ai/content-suggestions', {
      method: 'POST',
      body: JSON.stringify({ platform, count }),
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
  
  // Automation endpoints
  async testAutomation(content: string, platforms: string[]) {
    return this.request('/automation/demo-post', {
      method: 'POST',
      body: JSON.stringify({ content, platforms }),
    });
  }

  async getAutomationStatus() {
    return this.request('/automation/status');
  }

  async connectSocialAccount(platform: string, credentials: any) {
    return this.request(`/automation/connect/${platform}`, {
      method: 'POST',
      body: JSON.stringify({ credentials }),
    });
  }

  async disconnectSocialAccount(platform: string) {
    return this.request(`/automation/disconnect/${platform}`, {
      method: 'POST',
    });
  }

  async testAllConnections() {
    return this.request('/automation/test-connections', {
      method: 'POST',
    });
  }
}

export const api = new ApiClient();

export const schedulePost = async (
  platforms: string[],
  content: string,
  scheduledTime: Date,
  mediaUrls?: string[]
) => {
  // Implementation for scheduling posts across multiple platforms
  console.log('Scheduling post for:', platforms, 'at', scheduledTime);
  
  // This would integrate with a job queue system like Bull or Agenda
  // to handle delayed execution of posts
};

export const validateApiKeys = (platform: string, keys: Record<string, string>) => {
  // Validate API keys format and required fields
  const requirements = {
    twitter: ['apiKey', 'apiSecret', 'accessToken', 'accessTokenSecret'],
    linkedin: ['clientId', 'clientSecret', 'accessToken'],
    instagram: ['accessToken']
  };

  const required = requirements[platform as keyof typeof requirements];
  return required.every(key => keys[key] && keys[key].length > 0);
};