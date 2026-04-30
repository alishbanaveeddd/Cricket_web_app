import React from 'react';

const Field = ({ batsmanRef, ballRef }) => {
  return (
    <div className="field">
      {/* Pitch */}
      <div className="pitch-rect">
        <div className="crease-top"></div>
        <div className="stumps-top">
          <div className="stump"></div><div className="stump"></div><div className="stump"></div>
        </div>
        
        <div className="crease-bottom"></div>
        <div className="stumps-bottom">
          <div className="stump"></div><div className="stump"></div><div className="stump"></div>
        </div>
      </div>

      {/* Batsman */}
      <div className="batsman" ref={batsmanRef}>
        <div className="batsman-head"></div>
        <div className="batsman-body"></div>
        <div className="batsman-bat"></div>
      </div>
      
      {/* Ball */}
      <div className="ball" ref={ballRef}></div>
    </div>
  );
};

export default Field;
