import mongoose, { Document, Schema } from 'mongoose';

export interface IPost extends Document {
  userId: string;
  content: string;
  mediaUrls?: string[];
  platforms: string[];
  scheduledFor: Date;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  type: 'dynamic' | 'static';
  publishedAt?: Date;
  failureReason?: string;
  engagement?: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const PostSchema = new Schema<IPost>({
  userId: { 
    type: String, 
    required: true,
    ref: 'User'
  },
  content: { 
    type: String, 
    required: true,
    maxlength: 2000
  },
  mediaUrls: [String],
  platforms: [{
    type: String,
    enum: ['twitter', 'linkedin', 'instagram'],
    required: true
  }],
  scheduledFor: { 
    type: Date, 
    required: true 
  },
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'published', 'failed'],
    default: 'draft'
  },
  type: {
    type: String,
    enum: ['dynamic', 'static'],
    default: 'dynamic'
  },
  publishedAt: Date,
  failureReason: String,
  engagement: {
    likes: { type: Number, default: 0 },
    comments: { type: Number, default: 0 },
    shares: { type: Number, default: 0 },
    views: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

export const Post = mongoose.model<IPost>('Post', PostSchema);