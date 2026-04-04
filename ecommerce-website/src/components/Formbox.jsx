import React, { useState } from 'react';
// import { Link } from "react-router-dom";

function Formbox({setShowform}) {

 const [username, setUsername] = useState("");
 const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [login,setLogin]=useState(true);

  const Password =
  password.length >= 8 &&
  /[A-Z]/.test(password) &&
  /[a-z]/.test(password) &&
  /\d/.test(password) &&
  /[!@#$%^&*]/.test(password);

  const user= /[A-Z]/.test(username) && /[a-z]/.test(username);
  const handleSubmit=((e)=>{
    e.preventDefault();
    if(user && Password){
      alert("your Login form submitted Successfully....!!");
       setShowform(false);
    }
    else{
      alert("Please create a new account...!!")
    }
  })
  return (
   <section>
    <div className="modal-overlay" onClick={() => setShowform(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <span className="close" onClick={() => setShowform(false)}>×</span>
        {login?(
              <>
        <h2 className='login-head'>LOGIN</h2>

        <form onSubmit={handleSubmit} className='form-login'>
          <input
            type="text"
            placeholder="Username"
            
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
           
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className='form-submit'>Login</button> <br />
           <p> <button onClick={()=>setLogin(false)} className='sign'>Singup</button> </p>
        </form> 
       </>
        ):(
          <>
          <span className="back" onClick={() => setLogin(true)}>back</span>
             <h2 className='login-head'>Singup</h2>
              <form onSubmit={handleSubmit} className='form-login'>
          <input
            type="email"
            placeholder="Enter Your Email"
            
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder=" Create a Password"
           
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Conform a Password"
           
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className='form-submit'>Singup</button> 
        </form> 
          </>
        )}
        
      </div>
    </div>
   </section>
  )
}

export default Formbox;