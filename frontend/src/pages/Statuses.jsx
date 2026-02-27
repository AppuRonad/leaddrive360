import { useEffect, useState } from "react";
import axios from "axios";

function Statuses() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/leads")
      .then(res => {
        const grouped = {};
        res.data.forEach(lead => {
          grouped[lead.status] = (grouped[lead.status] || 0) + 1;
        });
        setData(Object.entries(grouped));
      });
  }, []);

  return (
    <div>
      <h1>Status Overview</h1>
      {data.map(([status, count]) => (
        <p key={status}>
          <strong>{status}</strong>: {count} leads
        </p>
      ))}
    </div>
  );
}

export default Statuses;