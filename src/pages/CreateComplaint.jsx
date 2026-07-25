import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

function CreateComplaint() {
  const [form, setForm] = useState({
    customer_name: "",
    email: "",
    product_name: "",
    batch_number: "",
    complaint: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [complaintId, setComplaintId] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitComplaint = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await api.post("/complaints/", form);

      setSuccess(true);

      setComplaintId(res.data.complaint_id);

      setForm({
        customer_name: "",
        email: "",
        product_name: "",
        batch_number: "",
        complaint: "",
      });

    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.detail ||
        "Complaint submission failed."
      );
    }

    setLoading(false);
  };

  if (success) {
    return (
      <div className="container mt-5" style={{ maxWidth: "700px" }}>
        <div className="card shadow p-5 text-center">

          <h2 className="text-success">
            ✅ Complaint Submitted Successfully
          </h2>

          <hr />

          <h4>Your Complaint ID</h4>

          <h2 className="text-primary">
            {complaintId}
          </h2>

          <p className="text-muted mt-3">
            Please save this Complaint ID.
            You can use it later to track the complaint.
          </p>

          <Link
            to="/track"
            className="btn btn-success mt-3"
          >
            Track Complaint
          </Link>

          <Link
            to="/"
            className="btn btn-outline-primary mt-3"
          >
            Back to Home
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "700px" }}>

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          Submit Complaint
        </h2>

        <form onSubmit={submitComplaint}>

          <div className="mb-3">
            <label className="form-label">
              Customer Name
            </label>

            <input
              type="text"
              className="form-control"
              name="customer_name"
              value={form.customer_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Email
            </label>

            <input
              type="email"
              className="form-control"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Product Name
            </label>

            <input
              type="text"
              className="form-control"
              name="product_name"
              value={form.product_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Batch Number
            </label>

            <input
              type="text"
              className="form-control"
              name="batch_number"
              value={form.batch_number}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Complaint
            </label>

            <textarea
              rows="5"
              className="form-control"
              name="complaint"
              value={form.complaint}
              onChange={handleChange}
              required
            />
          </div>

          <button
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default CreateComplaint;