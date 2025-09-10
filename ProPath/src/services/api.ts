import type { PlayerStats } from '../types/player';
import { logger } from './logger';

// Our backend proxy base URL
const BACKEND_BASE_URL = 'http://localhost:4000/api/player';

// Fetch player stats from your backend
export const fetchPlayerStats = async (
  username: string,
  tag: string
): Promise<PlayerStats> => {
  const response = await fetch(`${BACKEND_BASE_URL}/${username}/${tag}`);
  if (!response.ok) {
    throw new Error(`Backend error: ${response.statusText}`);
  }
  return await response.json(); // already in PlayerStats format
};

// Mock fallback (unchanged)
export const fetchMockPlayerStats = async (
  username: string,
  tag: string
): Promise<PlayerStats> => {
  logger.info('API_CALL', `Using mock data for ${username}#${tag}`, { username, tag });

  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

  const mockStats: PlayerStats = {
    username,
    tag,
    rank: ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Immortal', 'Radiant'][Math.floor(Math.random() * 8)],
    rr: Math.floor(Math.random() * 100),
    wins: Math.floor(Math.random() * 100) + 10,
    losses: Math.floor(Math.random() * 80) + 5,
    winRate: Math.floor(Math.random() * 40) + 50,
    kd: +(Math.random() * 2 + 0.5).toFixed(2),
    headshots: Math.floor(Math.random() * 30) + 15,
    peakRank: 'Diamond 2',
    level: Math.floor(Math.random() * 200) + 50,
  };

  logger.success('API_CALL', `Mock data generated for ${username}#${tag}`, mockStats);
  return mockStats;
};
