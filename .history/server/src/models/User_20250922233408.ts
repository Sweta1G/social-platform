import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  businessInfo?: {
    name: string;
    industry: string;
    targetAudience: string;
    brandVoice: string;
    keyValues: string[];
    goals: string[];
  };
  connectedAccounts: {
    platform: 'twitter' | 'linkedin' | 'instagram';
    username: string;
    isActive: boolean;
    accessToken?: string;
    refreshToken?: string;
    connectedAt: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  password: { 
    type: String, 
    required: true,
    minlength: 6
  },
  name: { 
    type: String, 
    required: true,
    trim: true
  },
  businessInfo: {
    name: String,
    industry: String,
    targetAudience: String,
    brandVoice: String,
    keyValues: [String],
    goals: [String]
  },
  connectedAccounts: [{
    platform: {
      type: String,
      enum: ['twitter', 'linkedin', 'instagram'],
      required: true
    },
    username: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    accessToken: String,
    refreshToken: String,
    connectedAt: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

export const User = mongoose.model<IUser>('User', UserSchema);