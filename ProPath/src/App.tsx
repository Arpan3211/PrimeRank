import React, { useState, useCallback } from 'react';
import type { PlayerStats, SearchFormData } from './types/player';
import { fetchPlayerStats } from './services/api';
import { useLogger } from './hooks/useLogger';

import { Header } from './components/Layout';
import { SearchForm } from './components/SearchForm';
import { PlayerStatsCard } from './components/PlayerStats';
import { LoggingPanel } from './components/Logging';

const App: React.FC = () => {
  const [playerStats, setPlayerStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { logs, logger } = useLogger();

  React.useEffect(() => {
    logger.info('SYSTEM', 'Valorant stats application initialized');
  }, [logger]);

const handleSearch = useCallback(async (formData: SearchFormData) => {
  setLoading(true);

  try {
    const stats = await fetchPlayerStats(formData.username.trim(), formData.tag.trim());

    // Normalize API response
    const normalized = {
      username: formData.username,
      tag: formData.tag,
      rank: "Unranked",
      rr: 0,
      peakRank: null,
      winRate: 0,
      kd: 0,
      headshots: 0,
      wins: 0,
      losses: 0,
      level: null,
      ...stats.data,
    };
    console.log("stats:", stats);
    console.log("Normalized stats:", normalized);
    setPlayerStats(normalized);
    logger.success("USER_ACTION", "Player stats displayed successfully");
  } catch (error) {
    logger.error("ERROR", "Failed to load player stats", { 
      ...formData, 
      error: error instanceof Error ? error.message : "Unknown error"
    });
  } finally {
    setLoading(false);
  }
}, [logger]);


  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-red-900 via-black to-blue-900 text-white">
      {/* Full Width Container */}
      <div className="w-full min-h-screen px-2 sm:px-6 lg:px-4 py-2 sm:py-8 lg:py-6">
        {/* Content Container - Max width with centering */}
        <div className="w-full max-w-8xl mx-auto">
          <Header />
          
          <SearchForm onSearch={handleSearch} loading={loading} />
          
          {playerStats && <PlayerStatsCard stats={playerStats} />}
          
          <LoggingPanel logs={logs} />
        </div>
      </div>
    </div>
  );
};

export default App;