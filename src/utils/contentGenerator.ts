// AI Content Generation utilities

export interface ContentPrompt {
  businessType: string;
  industry: string;
  targetAudience: string;
  contentType: 'text' | 'image' | 'video';
  tone: 'professional' | 'casual' | 'humorous' | 'inspirational';
  platform: 'twitter' | 'linkedin' | 'instagram';
}

export const generateContent = async (prompt: ContentPrompt): Promise<string> => {
  // This would integrate with OpenAI API or similar AI service
  // For now, returning mock responses based on the prompt

  const templates = {
    twitter: {
      professional: [
        "Industry insight: {topic} is transforming how we think about {industry}. What's your take? #Innovation #Industry",
        "Quick tip: {tip} can boost your {metric} by up to {percentage}%. Have you tried this approach?",
        "Breaking: New study shows {statistic} in {industry}. This changes everything. Thread 🧵"
      ],
      casual: [
        "Just discovered {discovery} and it's a game-changer! 🚀 Anyone else trying this?",
        "Monday motivation: {quote} - What's inspiring you this week?",
        "That feeling when {situation} 😅 Can anyone relate?"
      ]
    },
    linkedin: {
      professional: [
        "After {years} years in {industry}, I've learned that {lesson}. Here's what I wish I knew when starting out:",
        "Excited to share that our team achieved {achievement}! This milestone represents {significance}.",
        "The future of {industry} lies in {trend}. Here's why every professional should pay attention:"
      ],
      inspirational: [
        "Success isn't just about reaching your destination, it's about the impact you make along the journey.",
        "Every challenge is an opportunity in disguise. What seemed impossible yesterday becomes your breakthrough tomorrow.",
        "Leadership isn't about having all the answers—it's about asking the right questions and empowering others to find solutions."
      ]
    },
    instagram: {
      casual: [
        "Behind the scenes of {activity} ✨ Love sharing the process with you all!",
        "Sunday vibes: {activity} and {feeling}. What's your perfect Sunday?",
        "New week, new goals! This week I'm focusing on {goal}. What's on your agenda?"
      ]
    }
  };

  const platformTemplates = templates[prompt.platform] || templates.twitter;
  const toneTemplates = platformTemplates[prompt.tone] || (platformTemplates as any).professional;
  const template = toneTemplates[Math.floor(Math.random() * toneTemplates.length)];

  // Simple template filling - in production, this would use AI
  return template
    .replace('{industry}', prompt.industry)
    .replace('{businessType}', prompt.businessType)
    .replace('{topic}', 'AI and automation')
    .replace('{tip}', 'consistent posting')
    .replace('{metric}', 'engagement')
    .replace('{percentage}', '25')
    .replace('{years}', '5')
    .replace('{lesson}', 'authenticity beats perfection every time')
    .replace('{achievement}', 'a 40% increase in client satisfaction')
    .replace('{significance}', 'months of hard work and dedication')
    .replace('{trend}', 'ethical AI implementation')
    .replace('{activity}', 'content creation')
    .replace('{feeling}', 'grateful')
    .replace('{goal}', 'improving work-life balance');
};

export const generateHashtags = (content: string, platform: string): string[] => {
  // Simple hashtag generation based on content analysis
  const commonHashtags = {
    twitter: ['#AI', '#Tech', '#Innovation', '#Business', '#Growth'],
    linkedin: ['#Leadership', '#Professional', '#Industry', '#Career', '#Business'],
    instagram: ['#BehindTheScenes', '#Inspiration', '#Growth', '#Community', '#Success']
  };

  return commonHashtags[platform as keyof typeof commonHashtags] || [];
};

export const optimizeContentForPlatform = (content: string, platform: string): string => {
  const limits = {
    twitter: 280,
    linkedin: 3000,
    instagram: 2200
  };

  const limit = limits[platform as keyof typeof limits] || 280;
  
  if (content.length <= limit) {
    return content;
  }

  // Truncate and add appropriate ending
  const truncated = content.substring(0, limit - 3);
  return platform === 'twitter' ? `${truncated}...` : `${truncated}...\n\n[Read more in comments]`;
};