import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function Complaint() {

  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();


  useEffect(() => {
    fetchComplaints();
  }, []);



  const fetchComplaints = async () => {

    try {

      const res = await api.get("/complaints/");
      setComplaints(res.data);

    } catch(err){

      console.log(err);

    }

  };



  const deleteComplaint = async(id)=>{

    if(!window.confirm("Delete this complaint?"))
      return;


    try{

      await api.delete(`/complaints/${id}`);

      alert("Deleted");

      fetchComplaints();

    }
    catch(err){

      console.log(err);

    }

  };



  const resolveComplaint = async(id)=>{

    try{

      await api.put(`/complaints/${id}?status=Resolved`);

      alert("Resolved");

      fetchComplaints();

    }
    catch(err){

      console.log(err);

    }

  };



  const filteredComplaints = complaints.filter((item)=>{

    return (

      item.customer_name?.toLowerCase()
      .includes(search.toLowerCase())

      ||

      item.product_name?.toLowerCase()
      .includes(search.toLowerCase())

      ||

      item.category?.toLowerCase()
      .includes(search.toLowerCase())

    );

  });



  return (

    <div className="container mt-5">


      <h2 className="mb-4">
        All Complaints
      </h2>



      <input

        className="form-control mb-4"

        placeholder="Search customer, product, category..."

        value={search}

        onChange={(e)=>setSearch(e.target.value)}

      />



      <div className="table-responsive">


      <table className="table table-bordered table-striped">


      <thead className="table-dark">

      <tr>

      <th>ID</th>
      <th>Customer</th>
      <th>Product</th>
      <th>Category</th>
      <th>Risk</th>
      <th>Status</th>
      <th>Action</th>

      </tr>

      </thead>



      <tbody>


      {filteredComplaints.map((item)=>(


      <tr 
      key={item.id}
      onClick={()=>navigate(`/complaints/${item.id}`)}
      style={{cursor:"pointer"}}
      >


      <td>{item.id}</td>


      <td>{item.customer_name}</td>


      <td>{item.product_name}</td>


      <td>{item.category}</td>


      <td>

      <span className={
        item.risk_level?.toLowerCase().includes("high")
        ?
        "badge bg-danger"
        :
        item.risk_level?.toLowerCase().includes("medium")
        ?
        "badge bg-warning text-dark"
        :
        "badge bg-success"
      }>

      {item.risk_level}

      </span>

      </td>



      <td>

      <span className={
        item.status==="Resolved"
        ?
        "badge bg-success"
        :
        "badge bg-primary"
      }>

      {item.status}

      </span>


      </td>



      <td onClick={(e)=>e.stopPropagation()}>



      {
      item.status!=="Resolved" &&

      <button
      className="btn btn-success btn-sm me-2"
      onClick={()=>resolveComplaint(item.id)}
      >

      Resolve

      </button>

      }



      <button

      className="btn btn-danger btn-sm"

      onClick={()=>deleteComplaint(item.id)}

      >

      Delete

      </button>


      </td>



      </tr>


      ))}



      </tbody>


      </table>


      </div>


    </div>

  );

}


export default Complaint;