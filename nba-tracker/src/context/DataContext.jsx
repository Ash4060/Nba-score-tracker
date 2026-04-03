import React, { createContext, useState, useEffect } from 'react';
import { initialPlayers, teams as mockTeams, initialMatches } from '../data/mockData';

export const DataContext = createContext();

export const calculateWinProbability = (homeTeam, awayTeam, homeScore, awayScore, teamsData) => {
  const scoreDiff = homeScore - awayScore;
  const homeStrength = teamsData?.[homeTeam]?.strength || 75;
  const awayStrength = teamsData?.[awayTeam]?.strength || 75;
  
  let homeProb = 50 + (scoreDiff * 1.5) + ((homeStrength - awayStrength) * 0.5);
  homeProb = Math.max(5, Math.min(95, homeProb));
  return {
    home: Math.round(homeProb),
    away: Math.round(100 - homeProb)
  };
};

export const DataProvider = ({ children }) => {
  const [matches, setMatches] = useState(initialMatches);
  const [players, setPlayers] = useState(initialPlayers);
  const [teams, setTeams] = useState(mockTeams);

  useEffect(() => {
    const fetchLiveData = async () => {
      try {
        const res = await fetch('https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard');
        if (!res.ok) throw new Error('API Error');
        const data = await res.json();
        
        const newMatches = [];
        const updatedTeams = { ...teams };
        
        data.events.forEach(event => {
          const homeCompetitor = event.competitions[0].competitors.find(c => c.homeAway === 'home');
          const awayCompetitor = event.competitions[0].competitors.find(c => c.homeAway === 'away');
          
          if (!homeCompetitor || !awayCompetitor) return;
          
          const homeTeamAbbr = homeCompetitor.team.abbreviation;
          const awayTeamAbbr = awayCompetitor.team.abbreviation;
          
          if (!updatedTeams[homeTeamAbbr]) {
            updatedTeams[homeTeamAbbr] = {
              id: homeTeamAbbr,
              name: homeCompetitor.team.displayName,
              color: `#${homeCompetitor.team.color || '000000'}`,
              logo: homeCompetitor.team.logo,
              strength: 75
            };
          }
          if (!updatedTeams[awayTeamAbbr]) {
            updatedTeams[awayTeamAbbr] = {
              id: awayTeamAbbr,
              name: awayCompetitor.team.displayName,
              color: `#${awayCompetitor.team.color || '000000'}`,
              logo: awayCompetitor.team.logo,
              strength: 75
            };
          }
          
          let statusText = 'UPCOMING';
          if (event.status.type.state === 'in') statusText = 'LIVE';
          else if (event.status.type.state === 'post') statusText = 'FINISHED';

          const period = event.status.period;
          const quarter = period === 1 ? '1st' : period === 2 ? '2nd' : period === 3 ? '3rd' : period >= 4 ? `${period}th` : '0';
          const homeScore = parseInt(homeCompetitor.score, 10) || 0;
          const awayScore = parseInt(awayCompetitor.score, 10) || 0;

          newMatches.push({
            id: event.id,
            homeTeam: homeTeamAbbr,
            awayTeam: awayTeamAbbr,
            homeScore: homeScore,
            awayScore: awayScore,
            quarter: quarter,
            timeRemaining: event.status.displayClock || '0:00',
            status: statusText,
            momentumMap: [
              { time: 'Start', [homeTeamAbbr]: 0, [awayTeamAbbr]: 0 },
              { time: 'Current', [homeTeamAbbr]: homeScore, [awayTeamAbbr]: awayScore }
            ]
          });
        });
        
        setTeams(updatedTeams);
        if (newMatches.length > 0) {
           setMatches(newMatches);
        }
      } catch (err) {
        console.error('Failed to fetch ESPN NBA data:', err);
      }
    };

    fetchLiveData();
    const interval = setInterval(fetchLiveData, 10000); // 10s polling

    return () => clearInterval(interval);
  }, []);

  return (
    <DataContext.Provider value={{ matches, players, teams, calculateWinProbability }}>
      {children}
    </DataContext.Provider>
  );
};
