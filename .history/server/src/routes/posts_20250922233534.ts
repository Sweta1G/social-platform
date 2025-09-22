import express from 'express';
import { auth } from '../middleware/auth';
import { Post } from '../models/Post';
import { User } from '../models/User';

const router = express.Router();

// Get all posts for user
router.get('/', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const posts = await Post.find({ userId }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

// Create new post
router.post('/', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { content, mediaUrls, platforms, scheduledFor, type } = req.body;

    if (!content || !platforms || !scheduledFor) {
      return res.status(400).json({ error: 'Content, platforms, and schedule time are required' });
    }

    const post = new Post({
      userId,
      content,
      mediaUrls,
      platforms,
      scheduledFor: new Date(scheduledFor),
      type: type || 'dynamic',
      status: 'scheduled'
    });

    await post.save();
    res.status(201).json(post);
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ error: 'Failed to create post' });
  }
});

// Update post
router.put('/:postId', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { postId } = req.params;
    const updates = req.body;

    const post = await Post.findOneAndUpdate(
      { _id: postId, userId },
      updates,
      { new: true }
    );

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ error: 'Failed to update post' });
  }
});

// Delete post
router.delete('/:postId', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { postId } = req.params;

    const post = await Post.findOneAndDelete({ _id: postId, userId });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: 'Failed to delete post' });
  }
});

// Get posts by date range (for calendar)
router.get('/calendar/:startDate/:endDate', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const { startDate, endDate } = req.params;

    const posts = await Post.find({
      userId,
      scheduledFor: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    }).sort({ scheduledFor: 1 });

    res.json(posts);
  } catch (error) {
    console.error('Get calendar posts error:', error);
    res.status(500).json({ error: 'Failed to fetch calendar posts' });
  }
});

// Get analytics/stats
router.get('/analytics', auth, async (req: any, res: any) => {
  try {
    const userId = req.userId;
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const stats = await Post.aggregate([
      { $match: { userId, createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: null,
          totalPosts: { $sum: 1 },
          publishedPosts: { $sum: { $cond: [{ $eq: ["$status", "published"] }, 1, 0] } },
          totalLikes: { $sum: "$engagement.likes" },
          totalComments: { $sum: "$engagement.comments" },
          totalShares: { $sum: "$engagement.shares" },
          totalViews: { $sum: "$engagement.views" }
        }
      }
    ]);

    const result = stats[0] || {
      totalPosts: 0,
      publishedPosts: 0,
      totalLikes: 0,
      totalComments: 0,
      totalShares: 0,
      totalViews: 0
    };

    // Calculate engagement rate
    const engagementRate = result.totalViews > 0 
      ? ((result.totalLikes + result.totalComments + result.totalShares) / result.totalViews * 100).toFixed(2)
      : 0;

    res.json({
      ...result,
      engagementRate: `${engagementRate}%`
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

export default router;