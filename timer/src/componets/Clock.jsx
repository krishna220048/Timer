import React, { useState } from 'react';
function Clock() {
  const [start, setStart] = useState(0);
  const [intervalId, setIntervalId] = useState(null);

  const onclickbutton = () => {
    const clock = setInterval(() => {
      setStart(prev => prev + 1);
    }, 700);
    setIntervalId(clock);
  };

  const stop = () => {
    clearInterval(intervalId);
    setIntervalId(null);
  };

  const reset = () => {
    clearInterval(intervalId);
    setIntervalId(null);
    setStart(0);
  };

  return (
    <>
    <h1 className='tittle'>Start-Stop Timer</h1>
    <div className="clock-container">
      <h1>{start}</h1>

      <div className="section-title">Start</div>
      <button className="start-btn" onClick={onclickbutton}>Start</button>

      <div className="section-title">Stop</div>
      <button className="stop-btn" onClick={stop}>Stop</button>

      <div className="section-title">Reset</div>
      <button className="reset-btn" onClick={reset}>Reset</button>
    </div>
    </>
  );
}

export default Clock;