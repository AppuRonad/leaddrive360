import { useEffect, useState } from "react";
import axios from "axios";

function Sources() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/leads")
      .then(res => {
        const grouped = {};
        res.data.forEach(lead => {
          grouped[lead.source] = (grouped[lead.source] || 0) + 1;
        });
        setData(Object.entries(grouped));
      });
  }, []);

  return (
    <div>
      <h1>Source Overview</h1>
      {data.map(([source, count]) => (
        <p key={source}>
          <strong>{source}</strong>: {count} leads
        </p>
      ))}
    </div>
  );
}

export default Sources;