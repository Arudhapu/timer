import { useState,useCallback,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

function App() {
  const [seconds, setSeconds] = useState(0)
  const [active , setActive] = useState(true)

  const activeTime = useCallback(()=>{
    setActive(!document.hidden)
  },[])

  useEffect(()=>{
   document.addEventListener("visibilitychange",activeTime);
   
   return(()=>{
    document.removeEventListener("visibilitychange",activeTime)
   })
},[activeTime])
     
useEffect(()=>{
  const time = setInterval(() => {
    if(active)
    setSeconds((prev) => prev+1)
  }, 1000); 
  return(()=>{
     clearInterval(time)
  })
},[active])

  return (
    <>
    <h3>Time spend : {seconds} seconds</h3>
    </>
  )
}

export default App
