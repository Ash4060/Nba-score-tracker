import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import PredictionBar from './PredictionBar';
import { PlayCircle, Video } from 'lucide-react';
import { motion } from 'framer-motion';

const MatchCard = ({ match }) => {
  const { teams } = useContext(DataContext);
  const homeTeam = teams[match.homeTeam] || { id: match.homeTeam, name: match.homeTeam, color: '#3B82F6', logo: '' };
  const awayTeam = teams[match.awayTeam] || { id: match.awayTeam, name: match.awayTeam, color: '#EF4444', logo: '' };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-gray-900 rounded-3xl shadow-lg shadow-gray-200/50 dark:shadow-none hover:shadow-xl hover:shadow-blue-900/10 transition-all duration-300 border border-gray-100 dark:border-gray-800 overflow-hidden"
    >
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 px-3 py-1.5 rounded-full">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600 dark:bg-red-500"></span>
            </span>
            <span className="text-xs font-bold text-red-600 dark:text-red-500 uppercase tracking-wider">Live</span>
          </div>
          <div className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full text-xs font-bold text-gray-700 dark:text-gray-300 shadow-inner">
            {match.quarter} • {match.timeRemaining}
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-col items-center space-y-3 flex-1 text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center p-2 rounded-2xl bg-gray-50 dark:bg-gray-800 shadow-inner">
              <img src={homeTeam.logo} alt={homeTeam.name} className="max-w-full max-h-full drop-shadow-md" />
            </div>
            <span className="font-extrabold text-lg md:text-xl">{homeTeam.id}</span>
          </div>
          
          <div className="flex flex-col items-center px-4">
            <div className="flex space-x-4 items-center">
              <motion.span key={'home-'+match.homeScore} initial={{y: -10, opacity: 0.5}} animate={{y: 0, opacity: 1}} className="text-4xl md:text-5xl font-black">{match.homeScore}</motion.span>
              <span className="text-gray-300 dark:text-gray-700 text-2xl font-light">-</span>
              <motion.span key={'away-'+match.awayScore} initial={{y: -10, opacity: 0.5}} animate={{y: 0, opacity: 1}} className="text-4xl md:text-5xl font-black">{match.awayScore}</motion.span>
            </div>
          </div>

          <div className="flex flex-col items-center space-y-3 flex-1 text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center p-2 rounded-2xl bg-gray-50 dark:bg-gray-800 shadow-inner">
              <img src={awayTeam.logo} alt={awayTeam.name} className="max-w-full max-h-full drop-shadow-md" />
            </div>
            <span className="font-extrabold text-lg md:text-xl">{awayTeam.id}</span>
          </div>
        </div>

        <PredictionBar homeTeam={match.homeTeam} awayTeam={match.awayTeam} homeScore={match.homeScore} awayScore={match.awayScore} />
        
        <div className="mt-8 flex space-x-3">
          <Link to={`/match/${match.id}`} className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3.5 rounded-xl font-bold flex justify-center items-center space-x-2 transition-all shadow-lg shadow-blue-600/30">
            <span>Match Details</span>
          </Link>
        </div>
        
        <div className="mt-4 flex gap-3">
          <button className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 py-3 rounded-xl text-sm font-bold flex justify-center items-center space-x-2 transition text-gray-800 dark:text-gray-200">
            <PlayCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Live Stream</span>
          </button>
          <button className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 py-3 rounded-xl text-sm font-bold flex justify-center items-center space-x-2 transition text-gray-800 dark:text-gray-200">
            <Video className="w-4 h-4 text-red-600 dark:text-red-500" />
            <span>Highlights</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MatchCard;
