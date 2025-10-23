import React from 'react'
import "../style.css"


export const Control = ({start,stop,reset}) => {
  return (
    <div className='control'>
<button onClick={start}>strat</button>
<button onClick={stop}>Stop</button>
<button onClick={reset}>Reset</button>
    </div>
  )
}
