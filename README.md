# SocialMind - AI-Powered Social Media Platform

## 🚀 Overview

SocialMind is a comprehensive AI-powered social media management platform designed for the Humanity Founders hackathon. It enables users to create, schedule, and manage content across multiple social media platforms using AI assistance.

## ✨ Features

- **User Authentication**: Secure JWT-based authentication system
- **AI Content Generation**: OpenAI-powered content creation and optimization
- **Multi-Platform Support**: Twitter, LinkedIn, and Instagram integration
- **Content Scheduling**: Plan and schedule posts for optimal timing
- **Analytics Dashboard**: Track engagement and performance metrics
- **Business Context**: Personalized AI responses based on business information
- **Responsive Design**: Modern UI with Tailwind CSS

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for build tooling
- **Context API** for state management

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **OpenAI API** for AI content generation

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Community Server
- Git

### Backend Setup
```bash
cd server
npm install
npm run dev
```

### Frontend Setup
```bash
npm install
npm run dev
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `/server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/socialmind
JWT_SECRET=your-super-secure-jwt-secret-here
OPENAI_API_KEY=your-openai-api-key-here
NODE_ENV=development
```

### OpenAI API Key (Optional)
- Sign up at [OpenAI Platform](https://platform.openai.com/)
- Generate an API key
- Add it to your `.env` file
- Note: The application works without OpenAI API key but AI features will be disabled

## 🚀 Getting Started

1. **Start MongoDB Service** (Windows):
   ```powershell
   Get-Service -Name "*mongo*"  # Check if running
   ```

2. **Start Backend Server**:
   ```bash
   cd server
   npm run dev
   ```
   Server will run on `http://localhost:5000`

3. **Start Frontend Server**:
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:5176` (or next available port)

4. **Access the Application**:
   - Open your browser to `http://localhost:5176`
   - Create a new account or login
   - Start managing your social media content!

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Posts
- `GET /api/posts` - Get user posts
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### AI Content
- `POST /api/ai/generate` - Generate AI content
- `POST /api/ai/optimize` - Optimize existing content

### Social Media Integration
- `POST /api/social/connect/:platform` - Connect social account
- `GET /api/social/accounts` - Get connected accounts
- `POST /api/social/post/:platform` - Post to platform

## 🏗 Architecture

### Frontend Structure
```
src/
├── component/          # React components
│   ├── Layout.tsx     # Main layout wrapper
│   ├── Dashboard.tsx  # Main dashboard
│   ├── AuthPage.tsx   # Authentication forms
│   ├── PostModal.tsx  # Post creation modal
│   ├── Calendar.tsx   # Content calendar
│   ├── Chatbot.tsx    # AI assistant
│   ├── Analytics.tsx  # Analytics dashboard
│   └── Settings.tsx   # User settings
├── contexts/          # React contexts
│   └── AuthContext.tsx # Authentication context
├── hooks/             # Custom React hooks
│   ├── useAuth.ts     # Authentication hook
│   └── usePosts.ts    # Posts management hook
├── types/             # TypeScript definitions
│   └── index.ts       # Main type definitions
└── utils/             # Utility functions
    ├── api.ts         # API client
    └── contentGenerator.ts # AI content utilities
```

### Backend Structure
```
server/src/
├── models/            # MongoDB models
│   ├── User.ts       # User model
│   └── Post.ts       # Post model
├── routes/            # Express routes
│   ├── auth.ts       # Authentication routes
│   ├── posts.ts      # Posts routes
│   ├── ai.ts         # AI content routes
│   ├── social.ts     # Social media routes
│   └── user.ts       # User routes
├── middleware/        # Express middleware
│   └── auth.ts       # JWT authentication middleware
└── index.ts          # Main server file
```

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Environment variable protection
- Input validation and sanitization

## 🎨 UI/UX Features

- Modern, responsive design
- Dark/light mode ready
- Intuitive navigation
- Real-time loading states
- Error handling with user feedback
- Mobile-first approach

## 🚀 Deployment

### Production Build
```bash
# Frontend
npm run build

# Backend
npm run build
```

### Deployment Platforms
- **Frontend**: Vercel, Netlify, or any static hosting
- **Backend**: Railway, Render, or any Node.js hosting
- **Database**: MongoDB Atlas for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🏆 Hackathon Submission

This project was developed for the Humanity Founders hackathon with the following key objectives:

1. **AI Integration**: Leverage OpenAI for intelligent content creation
2. **Multi-Platform Support**: Connect and post to major social platforms
3. **User Experience**: Intuitive interface for content management
4. **Scalability**: Architecture ready for production deployment
5. **Innovation**: Novel approach to social media automation

## 📞 Support

For support or questions:
- Create an issue in the repository
- Contact the development team

## 🎉 Acknowledgments

- OpenAI for AI capabilities
- MongoDB for database solutions
- React and Node.js communities
- Humanity Founders for the hackathon opportunity

---

**Built with ❤️ for the Humanity Founders Hackathon**