import './LoginSignup.css';
import { useState } from "react";

function LoginSignup() {

  const[action,setAction]= useState("BREVETS DE LA DC-RD");

  return(
    <>
      <img src="\assets\239420973news_logo.jpg" alt="" />
      <div className="container">
        <div className="header">
          <div className="text">{action}</div>
          <div className="underline"></div>
        </div>
       <div className="inputs">
         { /*action==="Login"? <div></div>: <div className="input">
            <input type="text" placeholder='Name' />
          </div>*/}
          
          <div className="input">
            <input type="text" placeholder='Login'/>
          </div>
          <div className="input">
            <input type="password" placeholder='Password' />
          </div>
        </div>
        {/*action==="Sign Up"? <div></div>:  <div className="forgot-password"> Forget Password? <span> Click Here! </span> </div>*/}
        <div className="submit-container">
          <div className="submit">Se connecter</div>
        </div>
      </div>
    </>
  )
}

export default LoginSignup;