import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      className="container d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "85vh" }}
    >
      <div className="text-center">

        <h1 className="fw-bold mb-3">
          AI Pharmaceutical Complaint Management System
        </h1>

        <p className="lead text-muted mb-5">
          Report medicine-related complaints quickly and securely.
          Our AI automatically analyzes every complaint to help
          pharmaceutical teams respond faster.
        </p>

        <div className="d-grid gap-3 col-md-6 mx-auto">

          <Link
            to="/submit"
            className="btn btn-primary btn-lg"
          >
            Submit Complaint
          </Link>

          <Link
            to="/track"
            className="btn btn-success btn-lg"
          >
            Track Complaint
          </Link>

          <hr />

          <p className="text-muted mb-2">
            Administrator Access
          </p>

          <Link
            to="/login"
            className="btn btn-dark btn-lg"
          >
            Admin Login
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Home;