// src/types/player.ts - Updated with API response types
export interface PlayerStats {
  username: string;
  tag: string;
  rank: string;
  rr: number;
  wins: number;
  losses: number;
  winRate: number;
  kd: number;
  headshots: number;
  peakRank?: string;
  level?: number;
}

export interface SearchFormData {
  username: string;
  tag: string;
}

// Tracker.gg API Response Types
export interface TrackerGGResponse {
  data: {
    platformInfo: {
      platformSlug: string;
      platformUserId: string;
      platformUserHandle: string;
      platformUserIdentifier: string;
      avatarUrl: string;
    };
    userInfo: {
      userId: number;
      isPremium: boolean;
      isVerified: boolean;
      isInfluencer: boolean;
      isPartner: boolean;
      countryCode: string | null;
      customAvatarUrl: string | null;
      customHeroUrl: string | null;
      socialAccounts: any[];
      pageviews: number;
      isSuspicious: boolean;
    };
    metadata: {
      name: string;
      tag: string;
      level: number;
      cardId: string;
      titleId: string;
      lastSeenAt: string;
    };
    segments: Array<{
      type: string;
      attributes: any;
      metadata: {
        name?: string;
        [key: string]: any;
      };
      expiryDate?: string;
      stats: {
        [key: string]: {
          rank?: number;
          percentile?: number;
          displayName: string;
          displayCategory: string;
          category: string;
          metadata: any;
          value: number | string;
          displayValue: string;
          displayType: string;
        };
      };
    }>;
    availableSegments: Array<{
      type: string;
      attributes: any;
      metadata: {
        name: string;
        [key: string]: any;
      };
    }>;
    expiryDate: string;
  };
}