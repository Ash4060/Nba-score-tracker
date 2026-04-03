import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import PlayerCard from '../components/PlayerCard';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

const Players = () => {
  const { players, teams } = useContext(DataContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState('pts');

  const filteredPlayers = players
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.team.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => b[sortKey] - a[sortKey]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-10">
      <header className="mb-10">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">Player Analytics</h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium text-lg">Detailed stats and performance tracking.</p>
      </header>

      <div className="bg-white dark:bg-gray-900 p-4 md:p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 items-center mb-10">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-5 top-1/2 min-w-5 h-5 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search players by name or team..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl py-3.5 pl-14 pr-4 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium outline-none transition shadow-inner"
          />
        </div>
        <div className="flex items-center space-x-3 w-full md:w-auto p-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl">
          <div className="px-3">
            <SlidersHorizontal className="w-5 h-5 text-gray-500" />
          </div>
          <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
          <select 
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value)}
            className="flex-1 md:flex-none bg-transparent border-none py-2 px-4 font-bold text-gray-700 dark:text-gray-300 focus:ring-0 outline-none cursor-pointer appearance-none"
          >
            <option value="pts">Sort by points (PTS)</option>
            <option value="ast">Sort by assists (AST)</option>
            <option value="reb">Sort by rebounds (REB)</option>
          </select>
        </div>
      </div>

      {filteredPlayers.length === 0 ? (
        <div className="text-center py-20 text-gray-400 font-bold text-xl">
          No players found matching your criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredPlayers.map((player, idx) => (
            <motion.div key={player.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2 }}>
              <PlayerCard player={player} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default Players;
