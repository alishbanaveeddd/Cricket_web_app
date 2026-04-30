import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Scoreboard from './components/Scoreboard';
import CommentaryBox from './components/CommentaryBox';
import Controls from './components/Controls';
import Field from './components/Field';
import ResultOverlay from './components/ResultOverlay';
import Settings from './components/Settings';

const PROBABILITIES = {
  aggressive: [
    { label: 'W', value: 'W', prob: 0.40, color: '#ef4444' },
    { label: '0', value: 0, prob: 0.10, color: '#94a3b8' },
    { label: '1', value: 1, prob: 0.10, color: '#cbd5e1' },
    { label: '2', value: 2, prob: 0.10, color: '#fcd34d' },
    { label: '3', value: 3, prob: 0.05, color: '#fbbf24' },
    { label: '4', value: 4, prob: 0.10, color: '#3b82f6' },
    { label: '6', value: 6, prob: 0.15, color: '#8b5cf6' },
  ],
  defensive: [
    { label: 'W', value: 'W', prob: 0.10, color: '#ef4444' },
    { label: '0', value: 0, prob: 0.30, color: '#94a3b8' },
    { label: '1', value: 1, prob: 0.30, color: '#cbd5e1' },
    { label: '2', value: 2, prob: 0.15, color: '#fcd34d' },
    { label: '3', value: 3, prob: 0.05, color: '#fbbf24' },
    { label: '4', value: 4, prob: 0.08, color: '#3b82f6' },
    { label: '6', value: 6, prob: 0.02, color: '#8b5cf6' },
  ]
};

const COMMENTARY_LIST = {
  W: ["Caught behind! What a delivery!", "Bowled absolute beauty!", "He's hit it straight to point!", "Stumped! Brilliant glovework!", "LBW! Plumb in front!"],
  0: ["Solid defense.", "Played that carefully.", "No run on that occasion.", "Driven straight to mid-off.", "Left alone outside off."],
  1: ["Nudged to mid-wicket for a single.", "Quick single taken.", "Pushed in the gap for one.", "Tapped to cover for a quick run.", "Drops it on the offside and runs."],
  2: ["Nicely played into the deep, they'll come back for two.", "Good running between the wickets there.", "Two runs added to the total.", "Flicked off the pads for a couple.", "Driven past the bowler for two."],
  3: ["Excellent placement, they push hard and get three.", "Great save at the boundary but three runs taken.", "Three more added.", "Pulled away, brilliant fielding stops the boundary."],
  4: ["Cracking shot! Through the covers for four!", "One bounce and over the ropes!", "Elegant drive for a boundary!", "Pulled ferociously for four!", "Sliced past point for a boundary!"],
  6: ["Into the crowd! Massive hit for six!", "He picked the bones out of that one!", "Out of the stadium! What a biggie!", "Dispatched into the stands!", "That's huge! Absolute monster of a hit!"]
};

function App() {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [maxOvers, setMaxOvers] = useState(2); // Configurable overs
  const [battingStyle, setBattingStyle] = useState('aggressive');
  const [gameStatus, setGameStatus] = useState('playing'); // playing, animating, result, over
  
  const [lastResult, setLastResult] = useState(null);
  const [commentary, setCommentary] = useState("Welcome to 2D Cricket Web Application!");
  const [ballHistory, setBallHistory] = useState([]);

  // Refs for performance and animation
  const reqRef = useRef(null);
  const sliderPosRef = useRef(0);
  const directionRef = useRef(1);
  const sliderDOMRef = useRef(null);
  
  const ballRef = useRef(null);
  const batsmanRef = useRef(null);
  const battingStyleRef = useRef(battingStyle);

  const MAX_WICKETS = 2; // Fixed max wickets as requested
  const SLIDER_SPEED = 1.0; 

  // Update effect for batting style ref
  useEffect(() => {
    battingStyleRef.current = battingStyle;
  }, [battingStyle]);

  // Request Animation Frame Loop
  const animateSlider = () => {
    if (gameStatus !== 'playing') return;

    sliderPosRef.current += SLIDER_SPEED * directionRef.current;
    
    if (sliderPosRef.current >= 100) {
      sliderPosRef.current = 100;
      directionRef.current = -1;
    } else if (sliderPosRef.current <= 0) {
      sliderPosRef.current = 0;
      directionRef.current = 1;
    }

    if (sliderDOMRef.current) {
      sliderDOMRef.current.style.left = `${sliderPosRef.current}%`;
    }

    reqRef.current = requestAnimationFrame(animateSlider);
  };

  useEffect(() => {
    if (gameStatus === 'playing') {
      reqRef.current = requestAnimationFrame(animateSlider);
    }
    return () => {
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
    };
  }, [gameStatus]);

  const getResultFromSlider = (pos, style) => {
    const probs = PROBABILITIES[style];
    let cum = 0;
    for (let p of probs) {
      cum += p.prob * 100;
      if (pos <= cum) {
        return p.value;
      }
    }
    return probs[probs.length - 1].value;
  };

  const handlePlayShot = () => {
    if (gameStatus !== 'playing') return;
    
    setGameStatus('animating'); // Stops the effect loop
    if (reqRef.current) cancelAnimationFrame(reqRef.current);
    
    // Play bowling animation
    if (ballRef.current) {
      ballRef.current.style.opacity = '1';
      const bowlerAnim = ballRef.current.animate([
        { top: '10%', left: '50%', transform: 'translate(-50%, -50%) scale(0.5)' },
        { top: '80%', left: '50%', transform: 'translate(-50%, -50%) scale(1.5)' }
      ], { duration: 600, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)' });

      bowlerAnim.onfinish = () => {
        // Trigger batting animation
        if (batsmanRef.current) {
          batsmanRef.current.classList.add('batting');
          
          const finalPos = sliderPosRef.current;
          const style = battingStyleRef.current;
          const res = getResultFromSlider(finalPos, style);

          // Animate ball after hit
          if (res === 'W') {
            ballRef.current.animate([
              { top: '80%', left: '50%', transform: 'translate(-50%, -50%) scale(1.5)' },
              { top: '85%', left: '50%', transform: 'translate(-50%, -50%) scale(1.5)' }
            ], { duration: 200, fill: 'forwards' });
          } else if (res > 0) {
            const randomX = Math.random() > 0.5 ? '10%' : '90%';
            ballRef.current.animate([
              { top: '80%', left: '50%', transform: 'translate(-50%, -50%) scale(1.5)' },
              { top: res === 6 ? '-20%' : '20%', left: randomX, transform: 'translate(-50%, -50%) scale(0.8)' }
            ], { duration: 600, easing: 'ease-out', fill: 'forwards' });
          } else {
             // dot ball
             ballRef.current.animate([
              { top: '80%', left: '50%', transform: 'translate(-50%, -50%) scale(1.5)' },
              { top: '82%', left: '52%', transform: 'translate(-50%, -50%) scale(1.5)' }
            ], { duration: 200, fill: 'forwards' });
          }

          setTimeout(() => {
            batsmanRef.current.classList.remove('batting');
            setTimeout(() => {
              ballRef.current.style.opacity = '0';
              resolveShot(res);
            }, 300); // let the ball travel a bit more before hiding
          }, 200); // swing duration
        } else {
          resolveShot();
        }
      };
    } else {
      resolveShot(); // fallback if no refs
    }
  };

  const getRandomCommentary = (resultCode) => {
    const options = COMMENTARY_LIST[resultCode];
    return options[Math.floor(Math.random() * options.length)];
  };

  const resolveShot = (preCalculatedRes = null) => {
    const finalPos = sliderPosRef.current;
    const style = battingStyleRef.current;
    const res = preCalculatedRes !== null ? preCalculatedRes : getResultFromSlider(finalPos, style);

    
    setLastResult(res);
    setCommentary(getRandomCommentary(res));
    
    let newRuns = runs;
    let newWickets = wickets;
    let newBalls = balls + 1;
    let hist = [...ballHistory];

    if (res === 'W') {
      newWickets += 1;
      hist.push('W');
    } else {
      newRuns += res;
      hist.push(res);
    }

    setRuns(newRuns);
    setWickets(newWickets);
    setBalls(newBalls);
    setBallHistory(hist);

    setGameStatus('result');

    setTimeout(() => {
      if (newWickets >= MAX_WICKETS || newBalls >= maxOvers * 6) {
        setGameStatus('over');
      } else {
        // Reset slider to 0 for next ball
        sliderPosRef.current = 0;
        directionRef.current = 1;
        if (sliderDOMRef.current) {
          sliderDOMRef.current.style.left = '0%';
        }
        setGameStatus('playing');
        setLastResult(null);
      }
    }, 2000); // Overlay stays for 2 seconds
  };

  const restartGame = () => {
    setRuns(0);
    setWickets(0);
    setBalls(0);
    setBattingStyle('aggressive');
    setGameStatus('playing');
    setLastResult(null);
    setCommentary("Game restarted! Best of luck!");
    setBallHistory([]);
    sliderPosRef.current = 0;
    directionRef.current = 1;
    if (sliderDOMRef.current) sliderDOMRef.current.style.left = '0%';
  };

  const ballsThisOver = balls % 6;
  const oversCompleted = Math.floor(balls / 6);

  return (
    <div className="app-container">
      <h1 className="game-title">T20 CRICKET CHAMPIONS</h1>
      
      <div className="game-layout">
        
        {/* LEFT SIDEBAR CONTROLS */}
        <div className="sidebar">
          
          <Settings 
            maxOvers={maxOvers} 
            setMaxOvers={setMaxOvers} 
            disabled={balls > 0} 
          />

          <Scoreboard 
            runs={runs} 
            wickets={wickets} 
            oversCompleted={oversCompleted} 
            ballsThisOver={ballsThisOver} 
            maxOvers={maxOvers} 
            ballHistory={ballHistory} 
            balls={balls} 
            gameStatus={gameStatus} 
          />
          
          <CommentaryBox 
            commentary={commentary} 
            balls={balls} 
          />

          <Controls 
            battingStyle={battingStyle} 
            setBattingStyle={setBattingStyle} 
            gameStatus={gameStatus} 
            handlePlayShot={handlePlayShot} 
            sliderDOMRef={sliderDOMRef} 
            PROBABILITIES={PROBABILITIES} 
          />
        </div>
        
        {/* RIGHT MAIN GAME AREA */}
        <div className="main-area">
          <div className="game-canvas-container">
            <Field batsmanRef={batsmanRef} ballRef={ballRef} />

            <ResultOverlay 
              gameStatus={gameStatus} 
              lastResult={lastResult} 
              runs={runs} 
              wickets={wickets} 
              restartGame={restartGame} 
            />
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default App;
