import { Link, useNavigate } from "react-router-dom";

function Navbar(){

  const navigate = useNavigate();


  const logout = ()=>{

    localStorage.removeItem("token");

    navigate("/");

  };


  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

      <div className="container">


        <Link 
        className="navbar-brand"
        to="/dashboard"
        >
          AIVOA Complaint System
        </Link>



        <div className="d-flex">


          <Link
          className="btn btn-outline-light me-2"
          to="/dashboard"
          >
            Dashboard
          </Link>



          <Link
          className="btn btn-outline-light me-2"
          to="/complaints"
          >
            Complaints
          </Link>



          <button
          className="btn btn-danger"
          onClick={logout}
          >
            Logout
          </button>


        </div>


      </div>


    </nav>

  );

}


export default Navbar;