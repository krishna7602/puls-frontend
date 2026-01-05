import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import VideoUpload from '../components/video/VideoUpload';
import React from 'react';

const Upload = () => {
  const navigate = useNavigate();

  const handleUploadSuccess = () => {
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Upload New Video</h1>
            <VideoUpload onUploadSuccess={handleUploadSuccess} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Upload;