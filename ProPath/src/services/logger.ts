import type { LogEntry, LogLevel, LogCategory } from '../types/logging';
import { MAX_LOGS } from '../utils/constants';

class Logger {
  private logs: LogEntry[] = [];
  private subscribers: ((logs: LogEntry[]) => void)[] = [];

  private createLog(
    level: LogLevel, 
    category: LogCategory, 
    message: string, 
    data?: any
  ): void {
    const log: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      level,
      category,
      message,
      data
    };
    
    this.logs.unshift(log);
    if (this.logs.length > MAX_LOGS) {
      this.logs = this.logs.slice(0, MAX_LOGS);
    }
    
    this.subscribers.forEach(callback => callback([...this.logs]));
    
    const consoleMethod = level === 'error' ? 'error' : level === 'warn' ? 'warn' : 'log';
    console[consoleMethod](`[${category}] ${message}`, data || '');
  }

  info(category: LogCategory, message: string, data?: any) {
    this.createLog('info', category, message, data);
  }

  warn(category: LogCategory, message: string, data?: any) {
    this.createLog('warn', category, message, data);
  }

  error(category: LogCategory, message: string, data?: any) {
    this.createLog('error', category, message, data);
  }

  success(category: LogCategory, message: string, data?: any) {
    this.createLog('success', category, message, data);
  }

  subscribe(callback: (logs: LogEntry[]) => void) {
    this.subscribers.push(callback);
    callback([...this.logs]);
    
    return () => {
      const index = this.subscribers.indexOf(callback);
      if (index > -1) this.subscribers.splice(index, 1);
    };
  }

  getLogs() {
    return [...this.logs];
  }
}

export const logger = new Logger();