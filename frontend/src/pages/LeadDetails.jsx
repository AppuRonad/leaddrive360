import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function LeadDetails() {
  const { id } = useParams();
  const [lead, setLead] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/leads")
      .then(res => {
        const found = res.data.find(l => l._id === id);
        setLead(found);
      });
  }, [id]);

  if (!lead) return <p>Loading...</p>;

  return (
    <div>
      <h1>📞 Lead Profile</h1>

      <div style={cardStyle}>
        <h2>{lead.name}</h2>

        <Section title="Contact Information">
          <p><strong>Email:</strong> {lead.email}</p>
          <p><strong>Phone:</strong> {lead.phone}</p>
          <p><strong>Location:</strong> {lead.location}</p>
        </Section>

        <Section title="Purchase Details">
          <p><strong>Car Interest:</strong> {lead.carInterest}</p>
          <p><strong>Budget:</strong> {lead.budget}</p>
          <p><strong>Source:</strong> {lead.source}</p>
        </Section>

        <Section title="Sales Tracking">
          <p><strong>Status:</strong> {lead.status}</p>
          <p><strong>Priority:</strong> {lead.priority}</p>
          <p><strong>Assigned To:</strong> {lead.assignedTo}</p>
          <p><strong>Follow Up:</strong> {lead.followUpDate?.substring(0,10)}</p>
          <p><strong>Lead Score:</strong> {lead.score}</p>
        </Section>

        <Section title="Notes">
          <p>{lead.notes}</p>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h3 style={{ borderBottom: "1px solid #eee", paddingBottom: "5px" }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
  marginTop: "20px",
  lineHeight: "1.8",
  maxWidth: "700px"
};

export default LeadDetails;