export const RANKS = [
  'Iron', 'Bronze', 'Silver', 'Gold', 
  'Platinum', 'Diamond', 'Immortal', 'Radiant'
] as const;

export const MAX_LOGS = 100;

export const LOG_COLORS = {
  error: { bg: 'bg-red-900', text: 'text-red-200', icon: 'text-red-400' },
  warn: { bg: 'bg-yellow-900', text: 'text-yellow-200', icon: 'text-yellow-400' },
  success: { bg: 'bg-green-900', text: 'text-green-200', icon: 'text-green-400' },
  info: { bg: 'bg-blue-900', text: 'text-blue-200', icon: 'text-blue-400' }
} as const;

// API Configuration
export const API_CONFIG = {
  TRACKER_GG_BASE_URL: 'https://api.tracker.gg/api/v2/valorant/standard/profile/riot',
  // USE_MOCK_DATA: !process.env.REACT_APP_TRACKER_GG_API_KEY, // Use mock data if no API key
  REQUEST_TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 2
} as const;