import { useEffect, useState } from "react";


const CleanupFunction = () => {
  const [toggle ,setToggle] = useState(false);

  return (
    <div>
      <h2>Clean-up Function Implementation</h2>
      <button className="btn" type="button" onClick={()=>setToggle(!toggle)}>Click to toggle</button>
      {toggle && <RandomComponent/>}  
    </div>
  )
};

// create a component 
// this component renders conditionally , so the 
// useeffect hook will also render everytime ( this component changes)
const RandomComponent =  () =>{

  useEffect(()=>{
    const someFunc = ()=>{
      // somefunctions
    }
    window.addEventListener('scroll' ,someFunc);

    // let us clean this
    return ()=> window.removeEventListener('scroll',someFunc);
  },[])

  return <h1>Hello There</h1>
}

export default CleanupFunction;
