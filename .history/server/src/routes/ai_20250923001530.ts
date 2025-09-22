import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { auth } from '../middleware/auth';
import { User } from '../models/User';

const router = express.Router();

// Initialize Gemini AI only if API key is available
let genAI: GoogleGenerativeAI | null = null;
if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

// Generate content based on user context and prompt
router.post('/generate-content', auth, async (req: any, res: any) => {
  try {
    if (!openai) {
      return res.status(500).json({ error: 'AI service not configured. Please set OPENAI_API_KEY environment variable.' });
    }

    const { prompt, platform, contentType = 'text', tone = 'professional' } = req.body;
    const userId = req.userId;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Get user context
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const businessInfo = user.businessInfo;
    let systemPrompt = `You are an AI content creator for social media. Create engaging, authentic content that doesn't sound overly AI-generated.`;
    
    if (businessInfo) {
      systemPrompt += `\n\nContext about the business:
      - Business: ${businessInfo.name || 'Not specified'}
      - Industry: ${businessInfo.industry || 'Not specified'}
      - Target Audience: ${businessInfo.targetAudience || 'Not specified'}
      - Brand Voice: ${businessInfo.brandVoice || tone}
      - Key Values: ${businessInfo.keyValues?.join(', ') || 'Not specified'}
      - Goals: ${businessInfo.goals?.join(', ') || 'Not specified'}`;
    }

    systemPrompt += `\n\nPlatform: ${platform}
    Content Type: ${contentType}
    Tone: ${tone}
    
    Guidelines:
    - Keep it authentic and human-like
    - Match the platform's style (Twitter: concise, LinkedIn: professional, Instagram: visual)
    - Include relevant hashtags when appropriate
    - Make it engaging and valuable to the audience
    - Avoid obvious AI language patterns`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt }
      ],
      max_tokens: 500,
      temperature: 0.8,
    });

    const generatedContent = completion.choices[0]?.message?.content;

    if (!generatedContent) {
      return res.status(500).json({ error: 'Failed to generate content' });
    }

    // Generate hashtags based on content and platform
    const hashtags = await generateHashtags(generatedContent, platform);

    res.json({
      content: generatedContent,
      hashtags,
      platform,
      contentType,
      tone
    });

  } catch (error: any) {
    console.error('Content generation error:', error);
    if (error.status === 401) {
      return res.status(401).json({ error: 'Invalid OpenAI API key' });
    }
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

// Save business context
router.post('/save-context', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { businessInfo } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { businessInfo },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'Business context saved successfully',
      businessInfo: user.businessInfo
    });
  } catch (error) {
    console.error('Save context error:', error);
    res.status(500).json({ error: 'Failed to save business context' });
  }
});

// Generate content suggestions based on trends
router.post('/content-suggestions', auth, async (req: any, res: any) => {
  try {
    if (!openai) {
      return res.status(500).json({ error: 'AI service not configured. Please set OPENAI_API_KEY environment variable.' });
    }

    const { platform, count = 5 } = req.body;
    const userId = req.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const businessInfo = user.businessInfo;
    const industry = businessInfo?.industry || 'general business';
    
    const systemPrompt = `Generate ${count} content ideas for ${platform} in the ${industry} industry. 
    Make them trendy, engaging, and valuable. Provide just the core ideas, not full posts.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Give me ${count} content ideas for my ${industry} business on ${platform}` }
      ],
      max_tokens: 300,
      temperature: 0.9,
    });

    const suggestions = completion.choices[0]?.message?.content
      ?.split('\n')
      .filter((line: string) => line.trim())
      .slice(0, count) || [];

    res.json({ suggestions });
  } catch (error) {
    console.error('Content suggestions error:', error);
    res.status(500).json({ error: 'Failed to generate content suggestions' });
  }
});

// Helper function to generate hashtags
async function generateHashtags(content: string, platform: string): Promise<string[]> {
  try {
    if (!openai) {
      // Fallback hashtags if OpenAI is not available
      const fallbackHashtags = {
        twitter: ['#Business', '#Growth', '#AI', '#Tech', '#Innovation'],
        linkedin: ['#Professional', '#Leadership', '#Industry', '#Career', '#Business'],
        instagram: ['#Inspiration', '#Growth', '#Community', '#Success', '#Motivation']
      };
      
      return (fallbackHashtags as any)[platform] || ['#Content', '#Social', '#Business'];
    }

    const systemPrompt = `Generate 3-5 relevant hashtags for this ${platform} content. Return only the hashtags with # symbols, separated by spaces.`;
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: content }
      ],
      max_tokens: 50,
      temperature: 0.5,
    });

    const hashtagString = completion.choices[0]?.message?.content || '';
    return hashtagString.split(' ').filter((tag: string) => tag.startsWith('#'));
  } catch (error) {
    // Fallback hashtags if API fails
    const fallbackHashtags = {
      twitter: ['#Business', '#Growth', '#AI', '#Tech', '#Innovation'],
      linkedin: ['#Professional', '#Leadership', '#Industry', '#Career', '#Business'],
      instagram: ['#Inspiration', '#Growth', '#Community', '#Success', '#Motivation']
    };
    
    return (fallbackHashtags as any)[platform] || ['#Content', '#Social', '#Business'];
  }
}

export default router;