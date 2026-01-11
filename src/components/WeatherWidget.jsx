import React, { useState } from 'react'

export default function WeatherWidget(props) {
  const [temp, setTemp] = useState(72)

  function changeTemp() {
    setTemp(temp + 1)
  }

  return (
    <div style={{ border: '1px solid black', padding: '10px' }}>
      <h3>Weather</h3>
      <p>Temperature: {temp}</p>
      <button onClick={changeTemp}>+</button>
    </div>
  )
}