import api from './api';
import { API_BASE_URL } from '../utils/constants';

export const videoService = {
  uploadVideo: async (file, onProgress) => {
    const formData = new FormData();
    formData.append('video', file);

    const response = await api.post('/videos/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        if (onProgress) onProgress(percentCompleted);
      }
    });

    return response.data;
  },

  listVideos: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.sensitivity) params.append('sensitivity', filters.sensitivity);

    const response = await api.get(`/videos?${params.toString()}`);
    return response.data;
  },

  getStreamUrl: (videoId) => {
    const token = localStorage.getItem('token');
    return `${API_BASE_URL}/videos/${videoId}/stream`;
  }
};