import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter , setCounter] = useState(5)
  
  //let counter = 15;
  const addValue = ()=>{
    
    setCounter(counter+1)
    console.log("value added" , counter);

  }

  const decreaseValue = () =>{
    if(counter>0)
      setCounter(counter-1);
    else counter =0;
  }

  return (
    <>
     <h1>Hello</h1>
     <h2>counter value : {counter}</h2>
     <button
     onClick={addValue}
     >Add Value {counter}</button>
     <br />
     <button
     onClick={decreaseValue}
     >Decrease Value {counter}</button>
    </>
  )
}

export default App
