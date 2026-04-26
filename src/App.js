
import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [person] = useState ({
    fullName: "Isra Oun ",
    bio: "Just a girl in her own world",
    img: "https://i1.sndcdn.com/avatars-QAPtT4N0bFkkkfon-VkyTzQ-t500x500.jpg"
  });
  const [shows, setShows] = useState(false);
  const [timer, setTimer] = useState(0);
  useEffect(() => {
    const interval = setInterval (() => {
      setTimer(prevTimer => prevTimer + 1);
    }, 1000);
    return () => clearInterval (interval);
  }, []);
    return (
      <div className='container'>
        <button className='toggle-btn' onClick={() => setShows(!shows)}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>
        {shows && (
          <div className='profile-card'>
            <img src={person.img}/>
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
          </div>
        )}
        <div className='timer-box'>
          time elapsed: <stron>{timer}</stron> seconds
        </div>
      </div>
    );
  }


export default App;
