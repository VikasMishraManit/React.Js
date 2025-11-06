import React from 'react'
import Check from './temp'


function App() {
  const userName = "Vikas Mishra"
  return (
    <>
   <Check/>
   // {userName} is a evaluated expression 
   <h1>The user is {userName}</h1>
   </>
  )
}

export default App
