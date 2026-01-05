import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, HardDrive } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import VideoPlayer from '../components/video/VideoPlayer';
import Loader from '../components/common/Loader';
import { videoService } from '../services/video.service';
import React from 'react';
import { formatFileSize, formatDate, getStatusColor, getSensitivityColor } from '../utils/helpers';

const VideoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const result = await videoService.listVideos({});
        const foundVideo = result.data.find(v => v._id === id);
        
        if (!foundVideo) {
          setError('Video not found');
        } else {
          setVideo(foundVideo);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load video');
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader size="lg" text="Loading video..." />
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <div className="max-w-4xl mx-auto">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-4"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Dashboard</span>
              </button>
              <div className="bg-red-50 text-red-600 p-4 rounded-lg">
                {error || 'Video not found'}
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <VideoPlayer videoId={video._id} />

              <div className="p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">{video.originalName}</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Calendar className="w-5 h-5" />
                    <span>{formatDate(video.createdAt)}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-600">
                    <User className="w-5 h-5" />
                    <span>{video.uploadedBy?.name || 'Unknown'}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-600">
                    <HardDrive className="w-5 h-5" />
                    <span>{formatFileSize(video.size)}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded text-sm font-medium ${getStatusColor(video.status)}`}>
                    {video.status}
                  </span>
                  <span className={`px-3 py-1 rounded text-sm font-medium ${getSensitivityColor(video.sensitivity)}`}>
                    {video.sensitivity}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default VideoDetail;