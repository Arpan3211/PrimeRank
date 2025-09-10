import React from 'react';

interface StatItemProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  sublabel?: string;
  valueColor?: string;
}

const StatItem: React.FC<StatItemProps> = ({ 
  icon, 
  value, 
  label, 
  sublabel, 
  valueColor = 'text-white' 
}) => (
  <div className="w-full h-full bg-gray-900/50 rounded-lg p-3 sm:p-4 lg:p-6 text-center hover:bg-gray-900/70 transition-all duration-200 border border-gray-800 hover:border-gray-600 flex flex-col justify-center items-center">
    <div className="flex justify-center mb-2 sm:mb-3">
      <div className="transform hover:scale-110 transition-transform duration-200">
        {icon}
      </div>
    </div>
    <div className={`text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold ${valueColor} mb-1`}>
      {value}
    </div>
    <div className="text-xs sm:text-sm lg:text-base text-gray-400 font-medium">
      {label}
    </div>
    {sublabel && (
      <div className="text-xs lg:text-sm text-gray-500 mt-1">
        {sublabel}
      </div>
    )}
  </div>
);

export default StatItem;