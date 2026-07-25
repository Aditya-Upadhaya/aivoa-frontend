import { useState } from "react";
import api from "../api/api";


function TrackComplaint(){

const [complaintId,setComplaintId]=useState("");
const [email,setEmail]=useState("");
const [result,setResult]=useState(null);


const track=async()=>{

try{

const res=await api.get(
"/complaints/track",
{
params:{
complaint_id:complaintId,
email:email
}
}
);

console.log("Response:", res.data);
setResult(res.data);

}
catch(error){

console.log(error.response.data);
setResult(null);

}

};


return(
<div>

<h2>Track Complaint</h2>


<input
placeholder="Complaint ID"
value={complaintId}
onChange={(e)=>setComplaintId(e.target.value)}
/>


<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>


<button onClick={track}>
Track
</button>


{result && (
  <pre>{JSON.stringify(result, null, 2)}</pre>
)}


</div>
)

}


export default TrackComplaint;