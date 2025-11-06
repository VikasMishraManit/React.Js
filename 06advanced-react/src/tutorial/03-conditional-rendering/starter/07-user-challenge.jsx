import { useState } from "react";


const UserChallenge = () => {
  const [user , setUser] = useState(null);

  const login = () =>{
    // connect to the db or the api data
    setUser({name : "The Batman"})
  }
  const logout = ()=>{
    setUser(null)
  }
  return (
    <>
    {user ? 
    <div>
      <h4>hello there , {user.name}</h4>
      <button className="btn" onClick={logout}>logout</button>
    </div>
    :
    <div>
      <h4>Please Login</h4>
      <button className="btn" onClick={login}>Click to login</button>
    </div>
    }
    </>
  )
};

export default UserChallenge;
