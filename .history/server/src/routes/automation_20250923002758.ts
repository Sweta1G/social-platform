import express from 'express';
import { socialMediaAutomation } from '../services/automation';
import { auth, AuthenticatedRequest } from '../middleware/auth';

const router = express.Router();

// Get connection status for all platforms
router.get('/status', auth, async (req: AuthenticatedRequest, res) => {
  try {
    const status = socialMediaAutomation.getConnectionStatus();
    res.json({ success: true, data: status });
  } catch (error) {
    console.error('Error getting automation status:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to get automation status' 
    });
  }
});

// Connect a social media account
router.post('/connect/:platform', auth, async (req: AuthenticatedRequest, res) => {
  try {
    const { platform } = req.params;
    const { credentials } = req.body;

    if (!credentials) {
      return res.status(400).json({
        success: false,
        error: 'Credentials are required'
      });
    }

    const success = await socialMediaAutomation.connectAccount(platform, credentials);
    
    if (success) {
      res.json({
        success: true,
        message: `Successfully connected to ${platform}`
      });
    } else {
      res.status(400).json({
        success: false,
        error: `Failed to connect to ${platform}. Please check your credentials.`
      });
    }
  } catch (error) {
    console.error(`Error connecting to ${req.params.platform}:`, error);
    res.status(500).json({
      success: false,
      error: 'Failed to connect account'
    });
  }
});

// Disconnect a social media account
router.post('/disconnect/:platform', auth, async (req: AuthenticatedRequest, res) => {
  try {
    const { platform } = req.params;
    const success = socialMediaAutomation.disconnectAccount(platform);
    
    if (success) {
      res.json({
        success: true,
        message: `Successfully disconnected from ${platform}`
      });
    } else {
      res.status(400).json({
        success: false,
        error: `Failed to disconnect from ${platform}`
      });
    }
  } catch (error) {
    console.error(`Error disconnecting from ${req.params.platform}:`, error);
    res.status(500).json({
      success: false,
      error: 'Failed to disconnect account'
    });
  }
});

// Test all connections
router.post('/test-connections', auth, async (req: AuthenticatedRequest, res) => {
  try {
    const results = await socialMediaAutomation.testAllConnections();
    res.json({
      success: true,
      data: results
    });
  } catch (error) {
    console.error('Error testing connections:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to test connections'
    });
  }
});

// Manually trigger automation for a specific post
router.post('/post/:postId', auth, async (req: AuthenticatedRequest, res) => {
  try {
    const { postId } = req.params;
    
    // In production, fetch the post from database
    // For demo, we'll create a mock post
    const mockPost = {
      _id: postId,
      userId: req.user?.id || 'demo-user',
      content: '🚀 This is a test post from our automation system! #SocialMedia #Automation #AI',
      platforms: ['twitter', 'linkedin'],
      scheduledFor: new Date().toISOString(),
      status: 'scheduled' as const,
      type: 'dynamic' as const
    };

    console.log(`🎯 Manual automation trigger for post ${postId}`);
    
    const result = await socialMediaAutomation.automatePost(mockPost);
    
    // In production, update the post status in database based on results
    if (result.success) {
      res.json({
        success: true,
        message: 'Post automated successfully',
        data: result.results
      });
    } else {
      res.status(400).json({
        success: false,
        error: 'Automation failed for some platforms',
        data: result.results
      });
    }
  } catch (error) {
    console.error('Error automating post:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to automate post'
    });
  }
});

// Run batch automation for all scheduled posts
router.post('/batch-run', auth, async (req: AuthenticatedRequest, res) => {
  try {
    console.log('🔄 Manual batch automation trigger');
    
    // This would normally be called by a cron job
    await socialMediaAutomation.batchAutomateScheduledPosts();
    
    res.json({
      success: true,
      message: 'Batch automation completed successfully'
    });
  } catch (error) {
    console.error('Error running batch automation:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to run batch automation'
    });
  }
});

// Update automation configuration
router.put('/config', auth, async (req: AuthenticatedRequest, res) => {
  try {
    const { config } = req.body;
    
    if (!config) {
      return res.status(400).json({
        success: false,
        error: 'Configuration is required'
      });
    }

    socialMediaAutomation.updateConfig(config);
    
    res.json({
      success: true,
      message: 'Automation configuration updated successfully'
    });
  } catch (error) {
    console.error('Error updating automation config:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update configuration'
    });
  }
});

// Demo endpoint to simulate social media posting
router.post('/demo-post', auth, async (req: AuthenticatedRequest, res) => {
  try {
    const { content, platforms } = req.body;
    
    if (!content || !platforms || !Array.isArray(platforms)) {
      return res.status(400).json({
        success: false,
        error: 'Content and platforms are required'
      });
    }

    // Create a mock post for demonstration
    const demoPost = {
      _id: `demo_${Date.now()}`,
      userId: req.user?.id || 'demo-user',
      content,
      platforms,
      scheduledFor: new Date().toISOString(),
      status: 'scheduled' as const,
      type: 'dynamic' as const
    };

    console.log('🎪 Running demo automation...');
    
    // First connect demo accounts (this would be done once in real scenario)
    const demoCredentials: { [key: string]: any } = {
      twitter: { apiKey: 'demo', apiSecret: 'demo', accessToken: 'demo', accessTokenSecret: 'demo' },
      linkedin: { clientId: 'demo', clientSecret: 'demo', accessToken: 'demo' },
      instagram: { accessToken: 'demo', userId: 'demo' }
    };
    
    for (const platform of platforms) {
      if (demoCredentials[platform]) {
        await socialMediaAutomation.connectAccount(platform, demoCredentials[platform]);
      }
    }
    
    // Run the automation
    const result = await socialMediaAutomation.automatePost(demoPost);
    
    res.json({
      success: true,
      message: '🎉 Demo automation completed!',
      data: {
        post: {
          content: demoPost.content,
          platforms: demoPost.platforms,
          scheduledFor: demoPost.scheduledFor
        },
        results: result.results,
        overallSuccess: result.success
      }
    });
  } catch (error) {
    console.error('Error running demo automation:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to run demo automation'
    });
  }
});

export default router;