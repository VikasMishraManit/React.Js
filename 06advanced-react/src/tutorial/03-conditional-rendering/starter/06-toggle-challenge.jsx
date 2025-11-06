import { useState } from "react";


const ToggleChallenge = () => {
   const [showAlert , setShowAlert] = useState(false);
   
   

  return (
    <>
    <h2>Toggle challenge</h2>
    <button className="btn" type='button' onClick={()=>setShowAlert(!showAlert)}> Toggle it</button>
   {showAlert &&  < Alert/>}
    </>
  )
};

const Alert = ()=>{
  return <div className="alert alert-danger">hello world</div>
}

export default ToggleChallenge;
