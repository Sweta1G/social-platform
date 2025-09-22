import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Calendar } from './components/Calendar';
import { Chatbot } from './components/Chatbot';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { PostModal } from './components/PostModal';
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