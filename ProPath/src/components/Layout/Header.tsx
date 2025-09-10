import React from 'react';

const Header: React.FC = () => (
  <div className="w-full text-center mb-2 sm:mb-3">
    <div className='flex flex-row justify-start align-center'>
      <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-3xl font-bold bg-gradient-to-r from-red-400 to-blue-400 bg-clip-text text-transparent leading-tight">
        PrimeRank </h1>
      <sub className='text-md text-gray-400'>Valorant Stats Tracker</sub>
    </div>
  </div>
);

export default Header;