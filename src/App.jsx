import { useRef, useState } from 'react'
import { Control } from './component/control';
import "./style.css"

function App() {
  const [time, settime] = useState(0);
  const timerref=useRef(null);

    const starttimer=()=>{
      if(timerref.current)return;
      timerref.current=setInterval(()=>{
        settime((prev)=>prev+1);
      },1000)
    };

    const stoptimer=()=>{
      clearInterval(timerref.current);
      timerref.current=null;
    }

    const resettimer=()=>{
      stoptimer();
      settime(0);
    }

    const formattime =(t)=>{
      const min=Math.floor(t/60)
      const sec =t%60;
        return `${min.toString().padStart(2,"0")}:${sec.toString().padStart(2,"0")}`
    }
  return (
  <div className='card'>
    <h2>
      Muneeb's Stop Watch
    </h2>
    <h1 className='time'>{formattime(time)}</h1>
     <Control start={starttimer} stop={stoptimer} reset={resettimer}/>
  </div>
        
  )
}

export default App
