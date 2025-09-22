import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Calendar, Copy } from 'lucide-react';
import { ChatMessage, ContentSuggestion } from '../types';

interface ChatbotProps {
  onScheduleContent: (content: string) => void;
}

export const Chatbot: React.FC<ChatbotProps> = ({ onScheduleContent }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your AI content assistant. I'll help you create engaging social media posts tailored to your business. Let's start by learning about your business - what industry are you in?",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<ContentSuggestion[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userMessage: string) => {
    // Simulate AI responses based on keywords
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('tech') || lowerMessage.includes('software') || lowerMessage.includes('ai')) {
      return "Great! Tech companies need to showcase innovation and expertise. Here are some content ideas for your tech business:";
    } else if (lowerMessage.includes('restaurant') || lowerMessage.includes('food') || lowerMessage.includes('cafe')) {
      return "Perfect! Food businesses thrive on visual content and customer engagement. Let me create some appetizing content ideas:";
    } else if (lowerMessage.includes('fitness') || lowerMessage.includes('gym') || lowerMessage.includes('health')) {
      return "Excellent! Fitness brands need motivational and educational content. Here are some powerful post ideas:";
    } else if (lowerMessage.includes('yes') || lowerMessage.includes('sounds good') || lowerMessage.includes('perfect')) {
      return "Wonderful! Based on our conversation, I've generated some personalized content suggestions for you:";
    } else {
      return "That's interesting! Tell me more about your target audience and what kind of content performs well for your business. What are your main business goals?";
    }
  };

  const generateContentSuggestions = (context: string) => {
    const suggestions: ContentSuggestion[] = [
      {
        id: '1',
        type: 'text',
        content: "🚀 Innovation doesn't wait for permission. What groundbreaking idea are you working on this week? Share it below and let's discuss! #Innovation #TechTrends #Startup",
        platforms: ['twitter', 'linkedin'],
        suggestedTime: 'Tomorrow 9:00 AM',
      },
      {
        id: '2',
        type: 'image',
        content: "Behind the scenes: Our development team collaborating on the next big feature. The future is built by passionate minds working together. 💻✨ #TeamWork #Development #TechLife",
        platforms: ['linkedin', 'instagram'],
        suggestedTime: 'Today 3:00 PM',
      },
      {
        id: '3',
        type: 'text',
        content: "Quick tip: The best code is not the most complex, but the most understandable. Clean, readable code saves time and reduces bugs. What's your favorite coding principle?",
        platforms: ['twitter', 'linkedin'],
        suggestedTime: 'Tomorrow 11:00 AM',
      },
    ];
    
    setSuggestions(suggestions);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = generateAIResponse(input);
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      // Generate content suggestions after a few exchanges
      if (messages.length > 4) {
        generateContentSuggestions(input);
      }
      
      setLoading(false);
    }, 1000 + Math.random() * 1000);
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Bot className="w-8 h-8 mr-3 text-purple-600" />
          AI Content Assistant
        </h1>
        <p className="text-gray-600 mt-1">Chat with our AI to generate personalized content for your social media</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm h-96 flex flex-col">
            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-3 ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}
                    
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                        message.role === 'user'
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>

                    {message.role === 'user' && (
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                    )}
                  </div>
                ))}
                
                {loading && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-gray-100 px-4 py-3 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Tell me about your business..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={loading}
                />
                <button
                  onClick={sendMessage}
                  disabled={loading || !input.trim()}
                  className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Suggestions */}
        <div className="space-y-4">
          <div className="flex items-center">
            <Sparkles className="w-5 h-5 text-yellow-500 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Content Suggestions</h3>
          </div>
          
          {suggestions.length > 0 ? (
            <div className="space-y-4">
              {suggestions.map((suggestion) => (
                <div key={suggestion.id} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      suggestion.type === 'text' ? 'bg-blue-100 text-blue-700' : 
                      suggestion.type === 'image' ? 'bg-green-100 text-green-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {suggestion.type}
                    </span>
                    <button
                      onClick={() => copyToClipboard(suggestion.content)}
                      className="p-1 hover:bg-gray-100 rounded"
                      title="Copy content"
                    >
                      <Copy className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  
                  <p className="text-sm text-gray-800 mb-3">{suggestion.content}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-1">
                      {suggestion.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="w-2 h-2 rounded-full bg-gray-300"
                          title={platform}
                        ></span>
                      ))}
                    </div>
                    <button
                      onClick={() => onScheduleContent(suggestion.content)}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded text-xs font-medium hover:from-blue-600 hover:to-purple-700 transition-all flex items-center"
                    >
                      <Calendar className="w-3 h-3 mr-1" />
                      Schedule
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <Sparkles className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Start chatting to get personalized content suggestions!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};