import { useState } from 'react';
import { Layout } from './component/Layout';
import { Dashboard } from './component/Dashboard';
import { Calendar } from './component/Calendar';
import { Chatbot } from './component/Chatbot';
import { Analytics } from './component/Analytics';
import { Settings } from './component/Settings';
import { PostModal } from './component/PostModal';
import { usePosts } from './hooks/usePosts';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showPostModal, setShowPostModal] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const { createPost } = usePosts();

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const handleCreatePost = () => {
    setShowPostModal(true);
  };

  const handleScheduleContent = (content: string) => {
    setModalContent(content);
    setShowPostModal(true);
    setCurrentPage('calendar');
  };

  const handleSavePost = async (postData: any) => {
    await createPost(postData);
    setModalContent('');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'calendar':
        return <Calendar onCreatePost={handleCreatePost} />;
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

  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold text-center py-20">SocialMind App Loading...</h1>
      <Layout currentPage={currentPage} onPageChange={handleNavigate}>
        {renderCurrentPage()}
      </Layout>
      
      <PostModal
        isOpen={showPostModal}
        onClose={() => {
          setShowPostModal(false);
          setModalContent('');
        }}
        onSave={handleSavePost}
        initialContent={modalContent}
      />
    </div>
  );
}

export default App;