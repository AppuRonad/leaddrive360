import { useState } from "react";
import axios from "axios";

function LeadManagement() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    source: "",
    carInterest: "",
    budget: "",
    location: "",
    priority: "Medium",
    notes: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createLead = async () => {
    try {
      await axios.post("http://localhost:5000/api/leads", form);
      alert("Lead Created Successfully!");
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Error creating lead");
    }
  };

  return (
    <div>
      <h1>⚙️ Lead Management</h1>

      <div style={cardStyle}>
        <h3>Create New Lead</h3>

        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="phone" placeholder="Phone" onChange={handleChange} />
        <input name="location" placeholder="Location" onChange={handleChange} />
        <input name="budget" placeholder="Budget" onChange={handleChange} />
        <input name="source" placeholder="Source (Google, Facebook)" onChange={handleChange} />
        <input name="carInterest" placeholder="Car Interest (SUV, Sedan)" onChange={handleChange} />

        <select name="priority" onChange={handleChange}>
          <option value="Low">Low</option>
          <option value="Medium" selected>Medium</option>
          <option value="High">High</option>
        </select>

        <textarea name="notes" placeholder="Notes" onChange={handleChange} />

        <button style={buttonStyle} onClick={createLead}>
          Create Lead
        </button>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  marginTop: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "450px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
};

const buttonStyle = {
  marginTop: "10px",
  padding: "10px",
  background: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default LeadManagement;