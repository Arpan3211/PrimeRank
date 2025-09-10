export type LogLevel = 'info' | 'warn' | 'error' | 'success';
export type LogCategory = 'USER_ACTION' | 'API_CALL' | 'ERROR' | 'SYSTEM';

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  category: LogCategory;
  message: string;
  data?: any;
}