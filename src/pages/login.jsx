import { useState } from "react";
import api from "../api/api";

function Login(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [loading,setLoading] = useState(false);


  const login = async(e)=>{

    e.preventDefault();

    setLoading(true);


    try{

      const res = await api.post("/auth/login",{
        email,
        password
      });


      localStorage.setItem(
        "token",
        res.data.access_token
      );


      alert("Login Successful");


      window.location.href="/dashboard";


    }
    catch(err){

      console.log(err);

      alert(
        err.response?.data?.detail ||
        "Login Failed"
      );

    }
    finally{

      setLoading(false);

    }

  };



  return(

<div 
className="container mt-5"
style={{maxWidth:"450px"}}
>


<div className="card shadow p-4">


<h2 className="text-center mb-4">
AIVOA Login
</h2>



<form onSubmit={login}>


<div className="mb-3">

<label>Email</label>

<input

type="email"

className="form-control"

placeholder="Enter email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

required

/>

</div>



<div className="mb-3">

<label>Password</label>


<input

type="password"

className="form-control"

placeholder="Enter password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

required

/>

</div>




<button

className="btn btn-primary w-100"

disabled={loading}

>


{
loading
?
"Logging in..."
:
"Login"
}


</button>



</form>


</div>


</div>

  );

}


export default Login;