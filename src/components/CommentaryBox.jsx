import React from 'react';

const CommentaryBox = ({ commentary, balls }) => {
  return (
    <div className="glass-panel commentary-box">
      <div className="commentary-label">MATCH COMMENTARY</div>
      <div className="commentary-text" key={balls}>{commentary}</div>
    </div>
  );
};

export default CommentaryBox;
