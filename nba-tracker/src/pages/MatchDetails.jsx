import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ArrowLeft, Activity, Users } from 'lucide-react';
import PredictionBar from '../components/PredictionBar';
import { motion } from 'framer-motion';

const MatchDetails = () => {
  const { id } = useParams();
  const { matches, teams, players } = useContext(DataContext);
  const match = matches.find(m => String(m.id) === String(id));

  if (!match) return <div className="p-8 flex justify-center items-center h-full"><span className="animate-pulse text-lg font-bold">Loading match details...</span></div>;

  const homeTeam = teams[match.homeTeam] || { id: match.homeTeam, name: match.homeTeam, color: '#3B82F6', logo: '' };
  const awayTeam = teams[match.awayTeam] || { id: match.awayTeam, name: match.awayTeam, color: '#EF4444', logo: '' };

  // Get matching players
  const matchPlayers = players.filter(p => p.team === match.homeTeam || p.team === match.awayTeam);
  
  // Aggregate stats for team comparison
  const homeStats = matchPlayers.filter(p => p.team === match.homeTeam).reduce((acc, p) => ({pts: acc.pts+p.pts, ast: acc.ast+p.ast, reb: acc.reb+p.reb}), {pts:0, ast:0, reb:0});
  const awayStats = matchPlayers.filter(p => p.team === match.awayTeam).reduce((acc, p) => ({pts: acc.pts+p.pts, ast: acc.ast+p.ast, reb: acc.reb+p.reb}), {pts:0, ast:0, reb:0});
  
  const comparisonData = [
    { name: 'PTS', home: homeStats.pts, away: awayStats.pts },
    { name: 'AST', home: homeStats.ast, away: awayStats.ast },
    { name: 'REB', home: homeStats.reb, away: awayStats.reb },
  ];

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="pb-10">
      <Link to="/" className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition mb-6 font-bold shadow-sm px-4 py-2 bg-white dark:bg-gray-800 rounded-xl">
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Matches</span>
      </Link>
      
      <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-gray-800 mb-8 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-gray-100 dark:border-gray-800 pb-10 space-y-8 md:space-y-0">
          <div className="flex flex-col items-center space-y-4">
            <motion.img initial={{ y: -10 }} animate={{ y: 0 }} src={homeTeam.logo} alt={homeTeam.name} className="w-28 h-28 md:w-40 md:h-40 drop-shadow-2xl" />
            <h2 className="text-2xl font-black">{homeTeam.name}</h2>
          </div>
          <div className="text-center px-4 w-full md:w-auto">
            <div className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-widest bg-gray-100 dark:bg-gray-800 inline-block px-4 py-1.5 rounded-full shadow-inner">{match.quarter} - {match.timeRemaining}</div>
            <div className="flex items-center justify-center space-x-6 md:space-x-12">
              <span className="text-6xl md:text-8xl font-black tabular-nums">{match.homeScore}</span>
              <span className="text-4xl text-gray-300 dark:text-gray-700 font-light">-</span>
              <span className="text-6xl md:text-8xl font-black tabular-nums">{match.awayScore}</span>
            </div>
            <div className="mt-8 flex justify-center">
              <span className="bg-red-500 text-white shadow-lg shadow-red-500/40 px-6 py-2 rounded-full text-sm font-extrabold tracking-widest animate-pulse flex items-center space-x-2">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                <span>LIVE</span>
              </span>
            </div>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <motion.img initial={{ y: -10 }} animate={{ y: 0 }} src={awayTeam.logo} alt={awayTeam.name} className="w-28 h-28 md:w-40 md:h-40 drop-shadow-2xl" />
            <h2 className="text-2xl font-black">{awayTeam.name}</h2>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <PredictionBar homeTeam={match.homeTeam} awayTeam={match.awayTeam} homeScore={match.homeScore} awayScore={match.awayScore} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <Activity className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-xl font-bold">Momentum Graph</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={match.momentumMap}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.15} vertical={false} />
                <XAxis dataKey="time" tick={{fill: '#9CA3AF', fontWeight: 600}} axisLine={false} tickLine={false} dy={10} />
                <YAxis tick={{fill: '#9CA3AF', fontWeight: 600}} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip contentStyle={{backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff', borderRadius: '1rem', fontWeight: 'bold'}} itemStyle={{fontWeight: 700}} />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px', fontWeight: 600}} />
                <Line type="monotone" dataKey={match.homeTeam} stroke={homeTeam.color} strokeWidth={5} activeDot={{ r: 8, strokeWidth: 0 }} />
                <Line type="monotone" dataKey={match.awayTeam} stroke={awayTeam.color} strokeWidth={5} activeDot={{ r: 8, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <Users className="w-6 h-6 text-purple-500" />
            </div>
            <h3 className="text-xl font-bold">Team Comparison</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.15} vertical={false} />
                <XAxis dataKey="name" tick={{fill: '#9CA3AF', fontWeight: 600}} axisLine={false} tickLine={false} dy={10} />
                <YAxis tick={{fill: '#9CA3AF', fontWeight: 600}} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip cursor={{fill: '#374151', opacity: 0.05}} contentStyle={{backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff', borderRadius: '1rem', fontWeight: 'bold'}} />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px', fontWeight: 600}} />
                <Bar dataKey="home" name={homeTeam.id} fill={homeTeam.color} radius={[6, 6, 0, 0]} maxBarSize={60} />
                <Bar dataKey="away" name={awayTeam.id} fill={awayTeam.color} radius={[6, 6, 0, 0]} maxBarSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MatchDetails;
