import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import MatchCard from '../components/MatchCard';
import PlayerCard from '../components/PlayerCard';
import { TrendingUp, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { matches, players } = useContext(DataContext);

  // Top performers: just sort players by PTS for the dashboard
  const topPerformers = [...players].sort((a, b) => b.pts - a.pts).slice(0, 3);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="pb-10"
    >
      <header className="mb-10">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">Live Action</h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium text-lg">Real-time NBA match tracking and live predictions.</p>
      </header>

      <section className="mb-14">
        <div className="flex items-center space-x-3 mt-4 mb-8">
          <Activity className="w-8 h-8 text-red-500 animate-pulse" />
          <h2 className="text-2xl md:text-3xl font-bold">Ongoing Matches</h2>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {matches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-end mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-7 h-7 text-blue-500" />
            <h2 className="text-2xl md:text-3xl font-bold">Top Performers</h2>
          </div>
          <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Tonight</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {topPerformers.map((player, idx) => (
            <motion.div key={player.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}>
              <PlayerCard player={player} />
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default Dashboard;
