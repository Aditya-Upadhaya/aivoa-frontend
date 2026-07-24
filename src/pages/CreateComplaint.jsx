import { useState } from "react";
import api from "../api/api";

function CreateComplaint() {
  const [form, setForm] = useState({
    customer_name: "",
    email: "",
    product_name: "",
    batch_number: "",
    complaint: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitComplaint = async (e) => {
    e.preventDefault();

    try {
     await api.post("/complaints/", form);

      alert("Complaint Submitted Successfully!");

      setForm({
        customer_name: "",
        email: "",
        product_name: "",
        batch_number: "",
        complaint: "",
      });

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.detail || "Submission Failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "700px" }}>
      <h2 className="mb-4 text-center">Create Complaint</h2>

      <form onSubmit={submitComplaint}>

        <div className="mb-3">
          <label>Customer Name</label>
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
          <label>Email</label>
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
          <label>Product Name</label>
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
          <label>Batch Number</label>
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
          <label>Complaint</label>
          <textarea
            className="form-control"
            rows="5"
            name="complaint"
            value={form.complaint}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-success w-100">
          Submit Complaint
        </button>

      </form>
    </div>
  );
}

export default CreateComplaint;