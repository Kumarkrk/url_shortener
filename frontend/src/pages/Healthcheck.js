import { useEffect, useState } from "react";
import axios from "axios";

export default function Healthcheck() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:4000/api/health")
      .then((res) => setHealth(res.data));
  }, []);

  return (
    <div className="container">
      <h2 className="title">Healthcheck</h2>

      <div className="card">
        {health ? (
          <>
            <p><b>Server:</b> {health.server}</p>
            <p><b>Database:</b> {health.database}</p>
            <p><b>Uptime:</b> {Math.floor(health.uptime)} seconds</p>
            <p><b>Timestamp:</b> {new Date(health.timestamp).toLocaleString()}</p>
          </>
        ) : (
          <p>Checking server status...</p>
        )}
      </div>
    </div>
  );
}
