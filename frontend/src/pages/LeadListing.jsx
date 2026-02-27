import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function LeadListing() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = () => {
    axios
      .get("http://localhost:5000/api/leads")
      .then((res) => setLeads(res.data));
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/leads/${id}`, {
        status: newStatus,
      });
      fetchLeads(); // refresh list
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>📋 Lead Listing</h1>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          marginTop: "20px",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
        }}
      >
        <thead>
          <tr style={{ background: "#f9fafb" }}>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Source</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Score</th>
            <th style={thStyle}>Details</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id}>
              <td style={tdStyle}>{lead.name}</td>
              <td style={tdStyle}>{lead.source}</td>

              <td style={tdStyle}>
                <select
                  value={lead.status}
                  onChange={(e) =>
                    updateStatus(lead._id, e.target.value)
                  }
                  style={{
                    padding: "6px",
                    borderRadius: "6px",
                    border: "1px solid #d1d5db"
                  }}
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Converted">Converted</option>
                  <option value="Lost">Lost</option>
                </select>
              </td>

              <td style={tdStyle}>{lead.score}</td>

              <td style={tdStyle}>
                <Link to={`/leads/${lead._id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = { padding: "12px", textAlign: "left" };
const tdStyle = { padding: "12px", borderBottom: "1px solid #eee" };

export default LeadListing;