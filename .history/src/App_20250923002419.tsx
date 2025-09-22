import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthPage } from './component/AuthPage';
import { Layout } from './component/Layout';
import { Dashboard } from './component/Dashboard';
import { Calendar } from './component/Calendar';
import { Chatbot } from './component/Chatbot';
import { Analytics } from './component/Analytics';
import { Settings } from './component/Settings';
import { PostModal } from './component/PostModal';
import { usePosts } from './hooks/usePosts';

const AppContent = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showPostModal, setShowPostModal] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const [editingPost, setEditingPost] = useState<any>(null);
  const { createPost } = usePosts();

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const handleCreatePost = () => {
    setEditingPost(null);
    setModalContent('');
    setShowPostModal(true);
  };

  const handleEditPost = (post: any) => {
    setEditingPost(post);
    setModalContent(post.content);
    setShowPostModal(true);
  };

  const handleScheduleContent = (content: string) => {
    setModalContent(content);
    setEditingPost(null);
    setShowPostModal(true);
    setCurrentPage('calendar');
  };

  const handleSavePost = async (postData: any) => {
    if (editingPost) {
      // Update existing post
      console.log('Updating post:', editingPost._id, postData);
      // TODO: Implement update API call
    } else {
      // Create new post
      await createPost(postData);
    }
    setModalContent('');
    setEditingPost(null);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'calendar':
        return <Calendar onCreatePost={handleCreatePost} onEditPost={handleEditPost} />;
      case 'chatbot':
        return <Chatbot onScheduleContent={handleScheduleContent} />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <span className="text-white font-bold text-xl">SM</span>
          </div>
          <p className="text-gray-600">Loading SocialMind...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Layout currentPage={currentPage} onPageChange={handleNavigate}>
        {renderCurrentPage()}
      </Layout>
      
      <PostModal
        isOpen={showPostModal}
        onClose={() => {
          setShowPostModal(false);
          setModalContent('');
          setEditingPost(null);
        }}
        onSave={handleSavePost}
        initialContent={modalContent}
        editingPost={editingPost}
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;