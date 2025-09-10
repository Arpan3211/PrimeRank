import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Info, ChevronDown, ChevronRight } from 'lucide-react';
import type { LogEntry as LogEntryType } from '../../types/logging';
import { LOG_COLORS } from '../../utils/constants';

interface LogEntryProps {
  log: LogEntryType;
}

const LogEntryComponent: React.FC<LogEntryProps> = ({ log }) => {
  const [showData, setShowData] = useState(false);
  const colors = LOG_COLORS[log.level];
  
  const getIcon = () => {
    const iconClass = `w-4 h-4 ${colors.icon} flex-shrink-0`;
    switch (log.level) {
      case 'error':
      case 'warn':
        return <AlertCircle className={iconClass} />;
      case 'success':
        return <CheckCircle className={iconClass} />;
      default:
        return <Info className={iconClass} />;
    }
  };

  return (
    <div className="w-full p-3 sm:p-4 hover:bg-gray-800/50 transition-colors duration-150">
      <div className="w-full flex items-start gap-3">
        <div className="mt-0.5">
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0 w-full">
          {/* Meta Info */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
            <span className={`px-2 py-1 rounded text-xs font-medium ${colors.bg} ${colors.text} inline-block`}>
              {log.category}
            </span>
            <span className="text-xs text-gray-400">
              {new Date(log.timestamp).toLocaleString()}
            </span>
          </div>
          
          {/* Message */}
          <div className="text-sm sm:text-base text-gray-200 mb-2 leading-relaxed break-words">
            {log.message}
          </div>
          
          {/* Data Toggle */}
          {log.data && (
            <div className="w-full">
              <button
                onClick={() => setShowData(!showData)}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-300 transition-colors mb-2"
              >
                {showData ? (
                  <ChevronDown className="w-3 h-3" />
                ) : (
                  <ChevronRight className="w-3 h-3" />
                )}
                <span>View data</span>
              </button>
              
              {showData && (
                <div className="w-full bg-gray-800 rounded p-3 overflow-x-auto">
                  <pre className="text-xs text-gray-300 whitespace-pre-wrap break-all w-full">
                    {JSON.stringify(log.data, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LogEntryComponent;