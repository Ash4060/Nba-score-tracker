import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const PredictionBar = ({ homeTeam, awayTeam, homeScore, awayScore }) => {
  const { calculateWinProbability, teams } = useContext(DataContext);
  const probabilities = calculateWinProbability(homeTeam, awayTeam, homeScore, awayScore, teams);
  const homeObj = teams[homeTeam] || { name: homeTeam, color: '#3B82F6' };
  const awayObj = teams[awayTeam] || { name: awayTeam, color: '#EF4444' };

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mt-6">
      <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider text-center">Live Win Probability</h4>
      <div className="relative h-6 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden flex shadow-inner">
        <div 
          className="h-full transition-all duration-1000 ease-out flex items-center px-3"
          style={{ width: `${probabilities.home}%`, backgroundColor: homeObj.color}}
        >
          <span className="text-xs font-bold text-white drop-shadow-md">{probabilities.home}%</span>
        </div>
        <div 
          className="h-full transition-all duration-1000 ease-out flex items-center justify-end px-3"
          style={{ width: `${probabilities.away}%`, backgroundColor: awayObj.color}}
        >
          <span className="text-xs font-bold text-white drop-shadow-md">{probabilities.away}%</span>
        </div>
      </div>
      <div className="flex justify-between mt-2 px-1">
        <span className="text-sm font-medium">{homeObj.name}</span>
        <span className="text-sm font-medium">{awayObj.name}</span>
      </div>
    </div>
  );
};

export default PredictionBar;
