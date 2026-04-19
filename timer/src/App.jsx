
import React, { useState, useEffect } from 'react';
import './index.css';

// simple stopwatch/timer that increments every second
const App = () => {
  const [seconds, setSeconds] = useState(0);
  const [name, setName] = useState('');
  const [responseMessage, setResponseMessage] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // format seconds as MM:SS
  const format = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };
// const API_URL = 'https://26idcu9y11.execute-api.ap-south-1.amazonaws.com/hello';
const API_URL = '/api/hello'; // for local

  const submitName = async (e) => {
    e.preventDefault();
    if (!name) return;
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (data.message) {
        setResponseMessage(data.message);
      } else if (data.error) {
        setResponseMessage(data.error);
      }
    } catch (err) {
      setResponseMessage('Error connecting to backend');
    }
  };

  return (
    <div className="timer-app">
      <div className="timer-card">
        <h1 className="timer-label">Timer</h1>
        <span className="timer-value">{format(seconds)}</span>
      </div>

      <div className="name-card">
        <form onSubmit={submitName} className="name-form">
          <label htmlFor="nameInput">Enter your name:</label>
          <input
            id="nameInput"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit">Send to backend</button>
        </form>
        {responseMessage && <p className="response-message">{responseMessage}</p>}
      </div>
    </div>
  );
};

export default App