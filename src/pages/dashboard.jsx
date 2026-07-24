import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";


function Dashboard(){

  const [data,setData] = useState(null);


  useEffect(()=>{

    fetchAnalytics();

  },[]);



  const fetchAnalytics = async()=>{

    try{

      const res = await api.get("/analytics");

      setData(res.data);

    }
    catch(err){

      console.log(err);

    }

  };



  if(!data){

    return (
      <h3 className="text-center mt-5">
        Loading Dashboard...
      </h3>
    );

  }



  const riskData = [

    {
      name:"High",
      value:data.high_risk
    },

    {
      name:"Medium",
      value:data.medium_risk
    },

    {
      name:"Low",
      value:data.low_risk
    }

  ];



  const statusData = [

    {
      name:"Open",
      value:data.open
    },

    {
      name:"Resolved",
      value:data.resolved
    }

  ];




  return(

<div className="container mt-5">


<div className="d-flex justify-content-between mb-4">


<h2>
Complaint Dashboard
</h2>


<div>

<Link 
to="/create"
className="btn btn-primary me-2"
>
+ New Complaint
</Link>


<Link 
to="/complaints"
className="btn btn-success"
>
View Complaints
</Link>


</div>


</div>




<div className="row">


<div className="col-md-4 mb-3">

<div className="card shadow p-3">

<h5>Total Complaints</h5>

<h2>{data.total_complaints}</h2>

</div>

</div>




<div className="col-md-4 mb-3">

<div className="card shadow p-3">

<h5>High Risk</h5>

<h2 className="text-danger">
{data.high_risk}
</h2>

</div>

</div>




<div className="col-md-4 mb-3">

<div className="card shadow p-3">

<h5>Resolved</h5>

<h2 className="text-success">
{data.resolved}
</h2>

</div>

</div>


</div>





<div className="row mt-5">



<div className="col-md-6">


<div className="card shadow p-3">

<h4 className="text-center">
Risk Analysis
</h4>


<ResponsiveContainer width="100%" height={300}>


<PieChart>

<Pie

data={riskData}

dataKey="value"

nameKey="name"

outerRadius={100}

label

>


{
riskData.map((entry,index)=>(

<Cell key={index}/>

))
}


</Pie>


<Tooltip/>

<Legend/>


</PieChart>


</ResponsiveContainer>


</div>


</div>





<div className="col-md-6">


<div className="card shadow p-3">


<h4 className="text-center">
Complaint Status
</h4>



<ResponsiveContainer width="100%" height={300}>


<PieChart>


<Pie

data={statusData}

dataKey="value"

nameKey="name"

outerRadius={100}

label

>


{
statusData.map((entry,index)=>(

<Cell key={index}/>

))
}


</Pie>


<Tooltip/>

<Legend/>


</PieChart>


</ResponsiveContainer>


</div>


</div>


</div>


</div>


  );

}


export default Dashboard;