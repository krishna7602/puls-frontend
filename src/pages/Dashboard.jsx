import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import VideoList from '../components/video/VideoList';
import { useSocket } from '../hooks/useSocket';
import React from 'react';

const Dashboard = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    const handleVideoUploaded = () => {
      setRefreshTrigger(prev => prev + 1);
    };

    const handleVideoComplete = () => {
      setRefreshTrigger(prev => prev + 1);
    };

    socket.on('video-uploaded', handleVideoUploaded);
    socket.on('video-processing-complete', handleVideoComplete);

    return () => {
      socket.off('video-uploaded', handleVideoUploaded);
      socket.off('video-processing-complete', handleVideoComplete);
    };
  }, [socket]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Video Library</h1>
            <VideoList refreshTrigger={refreshTrigger} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;