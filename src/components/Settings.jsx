import React from 'react';

const Settings = ({ maxOvers, setMaxOvers, disabled }) => {
  return (
    <div className="glass-panel" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.1em' }}>MATCH SETTINGS</span>
      <select 
        value={maxOvers} 
        onChange={(e) => setMaxOvers(Number(e.target.value))}
        disabled={disabled}
        style={{
          background: 'rgba(0,0,0,0.3)',
          color: 'white',
          border: '1px solid rgba(255,255,255,0.1)',
          padding: '0.5rem',
          borderRadius: '8px',
          outline: 'none',
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
      >
        <option value={1}>1 Over Match</option>
        <option value={2}>2 Overs Match</option>
        <option value={5}>5 Overs Match</option>
        <option value={10}>10 Overs Match</option>
      </select>
    </div>
  );
}

export default Settings;
