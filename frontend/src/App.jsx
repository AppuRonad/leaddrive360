import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import LeadListing from "./pages/LeadListing";
import LeadDetails from "./pages/LeadDetails";
import LeadManagement from "./pages/LeadManagement";
import Statuses from "./pages/Statuses";
import Sources from "./pages/Sources";

function App() {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: "#f3f4f6",
        fontFamily: "Arial"
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "240px",
          background: "#111827",
          color: "white",
          padding: "20px"
        }}
      >
        <h2>🚗 HSR CRM</h2>
        <br />
        <Link to="/" style={linkStyle}>Dashboard</Link>
        <br /><br />
        <Link to="/leads" style={linkStyle}>Leads</Link>
        <br /><br />
        <Link to="/management" style={linkStyle}>Management</Link>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px" }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/leads" element={<LeadListing />} />
          <Route path="/leads/:id" element={<LeadDetails />} />
          <Route path="/management" element={<LeadManagement />} />
          <Route path="/statuses" element={<Statuses />} />
          <Route path="/sources" element={<Sources />} />
        </Routes>
      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "16px"
};

export default App;