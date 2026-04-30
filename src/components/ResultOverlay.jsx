import React from 'react';

const ResultOverlay = ({ gameStatus, lastResult, runs, wickets, restartGame }) => {
  if (gameStatus === 'result') {
    return (
      <div className="result-overlay">
        <div className={`result-text ${lastResult === 6 ? 'six' : lastResult === 4 ? 'four' : lastResult === 'W' ? 'wicket' : 'dot'}`}>
          {lastResult === 'W' ? 'WICKET!' : (lastResult === 0 ? 'DOT BALL' : `${lastResult} RUN${lastResult > 1 ? 'S' : ''}`)}
        </div>
      </div>
    );
  }

  if (gameStatus === 'over') {
    return (
      <div className="result-overlay" style={{backgroundColor: 'rgba(15, 23, 42, 0.95)'}}>
        <div className="result-text" style={{fontSize: '3rem', color: '#10b981', marginBottom: '1rem'}}>
          INNINGS OVER
        </div>
        <div className="score-main" style={{marginBottom: '2rem'}}>
          <h2 style={{fontSize: '1.5rem', color: '#94a3b8'}}>FINAL SCORE</h2>
          <div className="score-numbers" style={{fontSize: '5rem', color: '#f8fafc'}}>
            {runs} / {wickets}
          </div>
        </div>
        <button className="btn-primary" onClick={restartGame} style={{fontSize: '1.25rem', padding: '15px 40px'}}>
          START NEW GAME
        </button>
      </div>
    );
  }

  return null;
};

export default ResultOverlay;
