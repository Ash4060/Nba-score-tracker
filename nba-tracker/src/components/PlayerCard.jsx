import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const PlayerCard = ({ player }) => {
  const { teams } = useContext(DataContext);
  const team = teams[player.team];

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center space-x-4 hover:shadow-md transition">
      <img src={player.image} alt={player.name} className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 object-cover border-2 border-transparent hover:border-blue-500 transition-colors" />
      <div className="flex-1">
        <h4 className="font-bold text-lg leading-tight">{player.name}</h4>
        <div className="flex items-center space-x-2 mt-1">
          <img src={team.logo} className="w-4 h-4" alt="logo" />
          <span className="text-sm font-semibold text-gray-500">{team.id}</span>
        </div>
      </div>
      <div className="flex space-x-3 text-center">
        <div>
          <div className="text-xl font-black text-blue-600 dark:text-blue-400">{player.pts}</div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">PTS</div>
        </div>
        <div>
          <div className="text-xl font-black">{player.ast}</div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">AST</div>
        </div>
        <div>
          <div className="text-xl font-black">{player.reb}</div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">REB</div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
