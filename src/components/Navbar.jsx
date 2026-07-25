import { Routes, Route, Link } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/login";
import Dashboard from "../pages/dashboard";
import Complaint from "../pages/Complaint";
import CreateComplaint from "../pages/CreateComplaint";
import ComplaintDetails from "../pages/ComplaintDetails";
import TrackComplaint from "../pages/TrackComplaint";


function Navbar() {

  return (
    <>

      {/* Navigation Bar */}
      <nav
        style={{
          padding: "15px",
          background: "#1f2937",
          color: "white"
        }}
      >

        <Link 
          to="/" 
          style={{margin:"10px", color:"white"}}
        >
          Home
        </Link>


        <Link 
          to="/login" 
          style={{margin:"10px", color:"white"}}
        >
          Login
        </Link>


        <Link 
          to="/dashboard" 
          style={{margin:"10px", color:"white"}}
        >
          Dashboard
        </Link>


        <Link 
          to="/complaint" 
          style={{margin:"10px", color:"white"}}
        >
          Complaints
        </Link>


        <Link 
          to="/create-complaint" 
          style={{margin:"10px", color:"white"}}
        >
          Create Complaint
        </Link>


        <Link 
          to="/track-complaint" 
          style={{margin:"10px", color:"white"}}
        >
          Track Complaint
        </Link>


      </nav>



      <Routes>

        <Route 
          path="/" 
          element={<Home />} 
        />

        <Route 
          path="/login" 
          element={<Login />} 
        />

        <Route 
          path="/dashboard" 
          element={<Dashboard />} 
        />

        <Route 
          path="/complaint" 
          element={<Complaint />} 
        />

        <Route 
          path="/create-complaint" 
          element={<CreateComplaint />} 
        />

        <Route 
          path="/complaint-details/:id" 
          element={<ComplaintDetails />} 
        />

        <Route 
          path="/track-complaint" 
          element={<TrackComplaint />} 
        />

      </Routes>

    </>
  );
}


export default Navbar;