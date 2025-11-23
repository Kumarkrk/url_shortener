import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Stats from "./pages/Stats";
import Healthcheck from "./pages/Healthcheck";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="navbar">
        <Link to="/">Dashboard</Link>
        <Link to="/stats">Stats</Link>
        <Link to="/health">Healthcheck</Link>
      </div>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/health" element={<Healthcheck />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
