import express from 'express';
import { auth } from '../middleware/auth';
import { User } from '../models/User';
import axios from 'axios';

const router = express.Router();

// Connect Twitter account
router.post('/twitter/connect', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { accessToken, accessTokenSecret, username } = req.body;

    if (!accessToken || !accessTokenSecret || !username) {
      return res.status(400).json({ error: 'Access token, secret, and username are required' });
    }

    // Verify Twitter credentials (basic check)
    // In production, you'd verify with Twitter API
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Remove existing Twitter account if any
    user.connectedAccounts = user.connectedAccounts.filter(acc => acc.platform !== 'twitter');
    
    // Add new Twitter account
    user.connectedAccounts.push({
      platform: 'twitter',
      username,
      isActive: true,
      accessToken,
      refreshToken: accessTokenSecret,
      connectedAt: new Date()
    });

    await user.save();
    
    res.json({ message: 'Twitter account connected successfully' });
  } catch (error) {
    console.error('Twitter connect error:', error);
    res.status(500).json({ error: 'Failed to connect Twitter account' });
  }
});

// Connect LinkedIn account
router.post('/linkedin/connect', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { accessToken, username } = req.body;

    if (!accessToken || !username) {
      return res.status(400).json({ error: 'Access token and username are required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Remove existing LinkedIn account if any
    user.connectedAccounts = user.connectedAccounts.filter(acc => acc.platform !== 'linkedin');
    
    // Add new LinkedIn account
    user.connectedAccounts.push({
      platform: 'linkedin',
      username,
      isActive: true,
      accessToken,
      connectedAt: new Date()
    });

    await user.save();
    
    res.json({ message: 'LinkedIn account connected successfully' });
  } catch (error) {
    console.error('LinkedIn connect error:', error);
    res.status(500).json({ error: 'Failed to connect LinkedIn account' });
  }
});

// Connect Instagram account
router.post('/instagram/connect', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { accessToken, username } = req.body;

    if (!accessToken || !username) {
      return res.status(400).json({ error: 'Access token and username are required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Remove existing Instagram account if any
    user.connectedAccounts = user.connectedAccounts.filter(acc => acc.platform !== 'instagram');
    
    // Add new Instagram account
    user.connectedAccounts.push({
      platform: 'instagram',
      username,
      isActive: true,
      accessToken,
      connectedAt: new Date()
    });

    await user.save();
    
    res.json({ message: 'Instagram account connected successfully' });
  } catch (error) {
    console.error('Instagram connect error:', error);
    res.status(500).json({ error: 'Failed to connect Instagram account' });
  }
});

// Disconnect social account
router.delete('/:platform/disconnect', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { platform } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.connectedAccounts = user.connectedAccounts.filter(acc => acc.platform !== platform);
    await user.save();
    
    res.json({ message: `${platform} account disconnected successfully` });
  } catch (error) {
    console.error('Disconnect error:', error);
    res.status(500).json({ error: 'Failed to disconnect account' });
  }
});

// Post to Twitter
router.post('/twitter/post', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { content, mediaUrls } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const twitterAccount = user.connectedAccounts.find(acc => acc.platform === 'twitter' && acc.isActive);
    if (!twitterAccount) {
      return res.status(400).json({ error: 'Twitter account not connected' });
    }

    // Here you would integrate with Twitter API v2
    // For now, we'll simulate a successful post
    console.log('Posting to Twitter:', { content, mediaUrls, username: twitterAccount.username });
    
    res.json({ 
      success: true, 
      message: 'Posted to Twitter successfully',
      postId: `twitter_${Date.now()}`
    });
  } catch (error) {
    console.error('Twitter post error:', error);
    res.status(500).json({ error: 'Failed to post to Twitter' });
  }
});

// Post to LinkedIn
router.post('/linkedin/post', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { content, mediaUrls } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const linkedinAccount = user.connectedAccounts.find(acc => acc.platform === 'linkedin' && acc.isActive);
    if (!linkedinAccount) {
      return res.status(400).json({ error: 'LinkedIn account not connected' });
    }

    // Here you would integrate with LinkedIn API
    console.log('Posting to LinkedIn:', { content, mediaUrls, username: linkedinAccount.username });
    
    res.json({ 
      success: true, 
      message: 'Posted to LinkedIn successfully',
      postId: `linkedin_${Date.now()}`
    });
  } catch (error) {
    console.error('LinkedIn post error:', error);
    res.status(500).json({ error: 'Failed to post to LinkedIn' });
  }
});

// Post to Instagram
router.post('/instagram/post', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { content, mediaUrls } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const instagramAccount = user.connectedAccounts.find(acc => acc.platform === 'instagram' && acc.isActive);
    if (!instagramAccount) {
      return res.status(400).json({ error: 'Instagram account not connected' });
    }

    // Instagram requires media for posts
    if (!mediaUrls || mediaUrls.length === 0) {
      return res.status(400).json({ error: 'Instagram posts require media' });
    }

    // Here you would integrate with Instagram Basic Display API
    console.log('Posting to Instagram:', { content, mediaUrls, username: instagramAccount.username });
    
    res.json({ 
      success: true, 
      message: 'Posted to Instagram successfully',
      postId: `instagram_${Date.now()}`
    });
  } catch (error) {
    console.error('Instagram post error:', error);
    res.status(500).json({ error: 'Failed to post to Instagram' });
  }
});

export default router;