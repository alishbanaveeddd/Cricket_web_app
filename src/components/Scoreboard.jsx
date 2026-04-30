import React from 'react';

const Scoreboard = ({ runs, wickets, oversCompleted, ballsThisOver, maxOvers, ballHistory, balls, gameStatus }) => {
  return (
    <div className="glass-panel scoreboard">
      <div className="score-main">
        <h2>CURRENT SCORE</h2>
        <div className="score-numbers">{runs} / {wickets}</div>
      </div>
      
      <div className="score-stats">
        <div className="stat-box">
          <span className="stat-label">OVERS</span>
          <span className="stat-value">{oversCompleted}.{ballsThisOver}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">MAX OVERS</span>
          <span className="stat-value">{maxOvers}</span>
        </div>
      </div>

      <div className="overs-bar">
        {[...Array(6)].map((_, i) => {
          const isPlayed = i < ballsThisOver;
          const historyIndex = balls - ballsThisOver + i;
          const isWicket = isPlayed && ballHistory[historyIndex] === 'W';
          const isCurrent = i === ballsThisOver && gameStatus === 'playing';
          
          let className = 'ball-indicator ';
          if (isWicket) className += 'wicket';
          else if (isPlayed) className += 'played';
          else if (isCurrent) className += 'current';

          return <div key={i} className={className} />;
        })}
      </div>
    </div>
  );
};

export default Scoreboard;
