import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";

function ComplaintDetails(){

  const {id} = useParams();

  const [complaint,setComplaint] = useState(null);


  useEffect(()=>{

    fetchComplaint();

  },[]);



  const fetchComplaint = async()=>{

    try{

      const res = await api.get(`/complaints/${id}`);

      setComplaint(res.data);

    }
    catch(err){

      console.log(err);

    }

  };



  if(!complaint){

    return (
      <h3 className="text-center mt-5">
        Loading...
      </h3>
    );

  }



  return(

    <div className="container mt-5">


      <Link 
      to="/complaints"
      className="btn btn-secondary mb-3"
      >
        Back
      </Link>


      <div className="card shadow p-4">


        <h2>
          Complaint Details
        </h2>


        <hr/>


        <p>
          <b>ID:</b> {complaint.id}
        </p>


        <p>
          <b>Customer:</b> {complaint.customer_name}
        </p>


        <p>
          <b>Email:</b> {complaint.email}
        </p>


        <p>
          <b>Product:</b> {complaint.product_name}
        </p>


        <p>
          <b>Batch Number:</b> {complaint.batch_number}
        </p>


        <p>
          <b>Complaint:</b> {complaint.complaint}
        </p>


        <p>
          <b>Category:</b> {complaint.category}
        </p>


        <p>
          <b>Risk:</b> {complaint.risk_level}
        </p>


        <p>
          <b>Status:</b> {complaint.status}
        </p>


        <p>
          <b>AI Summary:</b> {complaint.ai_summary}
        </p>


      </div>


    </div>

  );

}


export default ComplaintDetails;