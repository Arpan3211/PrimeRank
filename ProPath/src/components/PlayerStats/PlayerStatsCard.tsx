import React from 'react';
import { User, Trophy, Target, TrendingUp, Star } from 'lucide-react';
import type { PlayerStats } from '../../types/player';
import StatItem from './StatItem';

interface PlayerStatsCardProps {
  stats: PlayerStats;
}

const PlayerStatsCard: React.FC<any> = ({ stats }) => {
  const { platformInfo, metadata, segments } = stats;
  return (

  
  <div className="w-full bg-gray-800/50 backdrop-blur rounded-lg p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 border border-gray-700 shadow-xl">
    {/* Player Header */}
    <div className="w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-6 sm:mb-8 text-center sm:text-left">
      {/* Avatar */}
      {platformInfo?.avatarUrl ? (
        <img
          src={platformInfo.avatarUrl}
          alt={platformInfo.platformUserHandle}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-blue-500 shadow-lg"
        />
      ) : (
        <div className="p-2 bg-blue-500/20 rounded-full">
          <User className="w-8 h-8 text-blue-400" />
        </div>
      )}

      <div className="flex-1">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
          {stats.username}
          <span className="text-blue-400">#{stats.tag}</span>
        </h2>

        {/* Riot handle from platformInfo */}
        {stats.platformInfo?.platformUserHandle && (
          <p className="text-gray-400 text-sm sm:text-base">
            Riot ID:{" "}
            <span className="text-blue-300 font-medium">
              {platformInfo.platformUserHandle}
            </span>
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 mt-2">
          <p className="text-gray-400 text-sm sm:text-base lg:text-lg">
            Player Statistics
          </p>
          {metadata.accountLevel && (
            <span className="bg-blue-600/20 text-blue-400 px-2 py-1 rounded-full text-xs sm:text-sm">
              Level &nbsp;{metadata.accountLevel}
            </span>
          )}
        </div>
      </div>
    </div>
    
    {/* Stats Grid - Full Width */}
    <div className="w-full grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
      <StatItem
        icon={<img src={segments[0].stats.rank.metadata.iconUrl} className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-yellow-400" />}
        value={segments[0].stats.rank.metadata.tierName}
        label="Current Rank"
        valueColor="text-yellow-400"
      />
      
      {stats.peakRank && (
        <StatItem
          icon={<Star className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-purple-400" />}
          value={stats.peakRank}
          label="Peak Rank"
          valueColor="text-purple-400"
        />
      )}
      
      <StatItem
        icon={<Target className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-green-400" />}
        value={`${segments[0].stats.matchesWinPct.displayValue}`}
        label="Win Rate"
        valueColor="text-green-400"
      />
      
      <StatItem
        icon={<div className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-400 border-2 border-blue-400 rounded-full w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 flex items-center justify-center text-xs sm:text-sm lg:text-base">K/D</div>}
        value={segments[0].stats.kDRatio.displayValue}
        label="K/D Ratio"
        valueColor="text-blue-400"
      />
      
      <StatItem
        icon={<TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-red-400" />}
        value={`${segments[0].stats.headshotsPercentage.displayValue}`}
        label="Headshot Rate"
        valueColor="text-red-400"
      />
    </div>
    
    {/* Win/Loss Summary - Full Width */}
    <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 text-sm sm:text-base lg:text-lg">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
        <span className="text-green-400 font-semibold">Wins: {segments[0].stats.matchesWon.value}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
        <span className="text-red-400 font-semibold">Losses: {segments[0].stats.matchesLost.value}</span>
      </div>
      <div className="text-gray-400">
        Total Games: {segments[0].stats.matchesPlayed.value}
      </div>
    </div>
  </div>)
};

export default PlayerStatsCard;