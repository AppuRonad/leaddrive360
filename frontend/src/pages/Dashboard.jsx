import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend
} from "recharts";

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"];

function Dashboard() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/leads/analytics/summary")
      .then((res) => setData(res.data));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h1>📊 Dashboard Overview</h1>

      <div style={{ display: "flex", gap: "20px", margin: "30px 0" }}>
        <Card title="Total Leads" value={data.totalLeads}
          onClick={() => navigate("/leads")} />

        <Card title="Conversion Rate"
          value={`${data.conversionRate}%`}
          onClick={() => navigate("/leads?status=Converted")} />

        <Card title="Statuses"
          value={data.statusData.length}
          onClick={() => navigate("/statuses")} />

        <Card title="Sources"
          value={data.sourceData.length}
          onClick={() => navigate("/sources")} />
      </div>

      <div style={{ display: "flex", gap: "50px" }}>
        <div>
          <h3>Status Breakdown</h3>
          <BarChart width={400} height={300} data={data.statusData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="_id" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#4f46e5" />
          </BarChart>
        </div>

        <div>
          <h3>Lead Sources</h3>
          <PieChart width={400} height={300}>
            <Pie
              data={data.sourceData}
              dataKey="count"
              nameKey="_id"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {data.sourceData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        width: "220px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        border: "1px solid #e5e7eb",
        cursor: "pointer"
      }}
    >
      <h4 style={{ color: "#6b7280" }}>{title}</h4>
      <h2 style={{ marginTop: "10px" }}>{value}</h2>
    </div>
  );
}

export default Dashboard;