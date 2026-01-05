import { useEffect, useState } from 'react';
import { useSocket } from './useSocket';

export const useVideoProgress = (videoId) => {
  const { socket, joinVideoRoom, leaveVideoRoom } = useSocket();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState(null);
  const [sensitivity, setSensitivity] = useState(null);

  useEffect(() => {
    if (!socket || !videoId) return;

    joinVideoRoom(videoId);

    socket.on('video-processing-progress', (data) => {
      if (data.videoId === videoId) {
        setProgress(data.progress);
      }
    });

    socket.on('video-processing-complete', (data) => {
      if (data.videoId === videoId) {
        setStatus(data.status);
        setSensitivity(data.sensitivity);
        setProgress(100);
      }
    });

    socket.on('video-processing-failed', (data) => {
      if (data.videoId === videoId) {
        setStatus('failed');
      }
    });

    return () => {
      leaveVideoRoom(videoId);
      socket.off('video-processing-progress');
      socket.off('video-processing-complete');
      socket.off('video-processing-failed');
    };
  }, [socket, videoId, joinVideoRoom, leaveVideoRoom]);

  return { progress, status, sensitivity };
};