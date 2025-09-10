import { useState, useEffect } from 'react';
import { LogEntry } from '../types/logging';
import { logger } from '../services/logger';

export const useLogger = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    const unsubscribe = logger.subscribe(setLogs);
    logger.info('SYSTEM', 'Logger hook initialized');
    return unsubscribe;
  }, []);

  return {
    logs,
    logger
  };
};