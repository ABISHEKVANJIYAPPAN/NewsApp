import React, { useState } from 'react'

function TimerApp() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    React.useEffect(() => {
        let timer;
        if (isRunning) {
            timer = setInterval(() => {
                setSeconds(prevSeconds => prevSeconds + 1);
            }, 1000);
        } return () => {
            clearInterval(timer);
      }
    }, [isRunning]);

  return (
    <div>
        <h2>Timer Application</h2>
        <p>{seconds} Seconds</p>
        <button onClick={() => setIsRunning(true)}>Start</button>
        <button onClick={() => setIsRunning(false)}>Stop</button>
        <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  )
}

export default TimerApp