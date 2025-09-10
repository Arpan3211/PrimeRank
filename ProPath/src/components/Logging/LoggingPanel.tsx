import React, { useState } from 'react';
import { Clock, Info, ChevronDown, ChevronUp } from 'lucide-react';
import type { LogEntry } from '../../types/logging';
import { logger } from '../../services/logger';
import LogEntryComponent from './LogEntry';

interface LoggingPanelProps {
  logs: LogEntry[];
}

const LoggingPanel: React.FC<LoggingPanelProps> = ({ logs }) => {
  const [showLogs, setShowLogs] = useState(false);

  const toggleLogs = () => {
    setShowLogs(!showLogs);
    logger.info('USER_ACTION', `Logging panel ${!showLogs ? 'opened' : 'closed'}`);
  };

  return (
    <div className="w-full">
      {/* Toggle Button */}
      <div className="w-full mb-4">
        <button
          onClick={toggleLogs}
          className="w-full sm:w-auto px-4 py-3 sm:py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm sm:text-base font-medium flex items-center justify-center sm:justify-start gap-2 transition-colors duration-200 border border-gray-600 hover:border-gray-500"
        >
          <Info className="w-4 h-4" />
          <span>{showLogs ? 'Hide' : 'Show'} System Logs</span>
          <span className="bg-gray-600 px-2 py-1 rounded-full text-xs">
            {logs.length}
          </span>
          {showLogs ? (
            <ChevronUp className="w-4 h-4 ml-auto sm:ml-2" />
          ) : (
            <ChevronDown className="w-4 h-4 ml-auto sm:ml-2" />
          )}
        </button>
      </div>

      {/* Logging Panel */}
      {showLogs && (
        <div className="w-full bg-gray-900 rounded-lg border border-gray-700 overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="w-full p-4 sm:p-6 border-b border-gray-700 bg-gray-800/50">
            <h3 className="font-semibold flex items-center gap-2 text-base sm:text-lg">
              <Clock className="w-5 h-5" />
              <span>System Logs</span>
              <div className="ml-auto text-xs sm:text-sm text-gray-400">
                Last {Math.min(logs.length, 100)} entries
              </div>
            </h3>
          </div>
          
          {/* Log Content */}
          <div className="w-full max-h-64 sm:max-h-80 lg:max-h-96 overflow-y-auto">
            {logs.length === 0 ? (
              <div className="w-full p-6 sm:p-8 text-gray-400 text-center">
                <Info className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm sm:text-base">No logs yet</p>
                <p className="text-xs sm:text-sm mt-2">System events will appear here</p>
              </div>
            ) : (
              <div className="w-full divide-y divide-gray-800">
                {logs.map((log) => (
                  <LogEntryComponent key={log.id} log={log} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoggingPanel;