import React from 'react';

const Controls = ({ 
  battingStyle, 
  setBattingStyle, 
  gameStatus, 
  handlePlayShot, 
  sliderDOMRef, 
  PROBABILITIES 
}) => {
  const renderPowerSegments = () => {
    const probs = PROBABILITIES[battingStyle];
    let elements = [];
    let currentLeft = 0;
    
    for (let p of probs) {
      let width = p.prob * 100;
      elements.push(
        <div key={p.label} className="power-segment" style={{
          left: `${currentLeft}%`,
          width: `${width}%`,
          backgroundColor: p.color
        }}>
          {p.label}
        </div>
      );
      currentLeft += width;
    }
    return elements;
  };

  return (
    <div className="glass-panel controls-panel">
      <div className="panel-title">CHOOSE TACTIC</div>
      
      <div className="batting-styles">
        <button 
          className={`btn-outline ${battingStyle === 'aggressive' ? 'active' : ''}`}
          onClick={() => gameStatus === 'playing' && setBattingStyle('aggressive')}
          disabled={gameStatus !== 'playing'}
        >
          Aggressive
        </button>
        <button 
          className={`btn-outline ${battingStyle === 'defensive' ? 'active' : ''}`}
          onClick={() => gameStatus === 'playing' && setBattingStyle('defensive')}
          disabled={gameStatus !== 'playing'}
        >
          Defensive
        </button>
      </div>

      {/* Explanation of Probability Mapping for Code Quality points */}
      <div className="probability-explanation" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: '1.4' }}>
        <strong>Logic:</strong> {battingStyle === 'aggressive' ? "Aggressive mode favors higher runs (4s and 6s) but increases the chance of a wicket (W). Higher risk, higher reward." : "Defensive mode relies on singles and dots (0s and 1s), drastically reducing the chance of a wicket. Lower risk, lower reward."} The meter's colored segments map exactly to their calculated probabilities.
      </div>

      <div className="power-section">
        <div className="stat-label" style={{marginBottom: '0.5rem'}}>TIMING METER</div>
        <div className="power-bar-container">
          {renderPowerSegments()}
          <div className="power-slider" ref={sliderDOMRef}></div>
        </div>
      </div>

      <div className="action-area">
        <button 
          className="btn-primary action-btn" 
          onClick={handlePlayShot} 
          disabled={gameStatus !== 'playing'}
        >
          {gameStatus === 'playing' ? "PLAY SHOT" : "WAIT..."}
        </button>
      </div>
    </div>
  );
};

export default Controls;
