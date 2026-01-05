export const API_BASE_URL = 'https://puls-backend-1.onrender.com/api';
export const SOCKET_URL = 'https://puls-backend-1.onrender.com';

export const VIDEO_STATUS = {
  UPLOADED: 'uploaded',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed'
};

export const VIDEO_SENSITIVITY = {
  SAFE: 'safe',
  FLAGGED: 'flagged',
  UNKNOWN: 'unknown'
};

export const USER_ROLES = {
  VIEWER: 'viewer',
  EDITOR: 'editor',
  ADMIN: 'admin'
};

export const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB