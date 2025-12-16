
// NOTE:
// This project uses PostgreSQL as the main database.
// MongoDB FLE config is kept only for future scalability
// and is currently not used in backend logic.

export const MONGODB_FLE_API_URL =
  process.env.REACT_APP_MONGODB_FLE_API_URL || 'http://localhost:5001';

// Helper to check environment
const isProduction = () => process.env.NODE_ENV === 'production';

// Returns main backend API URL
export const getApiBaseUrl = () => {
  return isProduction()
    ? process.env.REACT_APP_API_URL
    : 'http://localhost:5000/api';
};

// Currently unused (MongoDB not implemented yet)
export const getMongoDBFLEApiUrl = () => {
  return MONGODB_FLE_API_URL;
};
