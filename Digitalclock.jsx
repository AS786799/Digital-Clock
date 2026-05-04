import React, { useState, useEffect } from 'react';

function Digitalclock() {
  const [time, settime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      settime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  function format() {
    let hours = time.getHours();
    const minute = time.getMinutes();
    const seconds = time.getSeconds();
    const meredium = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    return `${padZero(hours)}:${padZero(minute)}:${padZero(seconds)} ${meredium}`;
  }

  function padZero(number) {
    return number < 10 ? "0" + number : number;
  }

  return (
    <div className='clock-container'>
      <div className='clock'>
        <span>{format()}</span>
      </div>
    </div>
  );
}

export default Digitalclock;
