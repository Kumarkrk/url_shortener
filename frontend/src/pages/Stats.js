import { useEffect, useState } from "react";
import axios from "axios";

export default function Stats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:4000/api/stats").then((res) => setStats(res.data));
  }, []);

  return (
    <div className="container">
      <h2 className="title">Statistics</h2>

      <div className="card">
        {stats ? (
          <>
            <p><b>Total URLs:</b> {stats.totalUrls}</p>
            <p><b>Total Clicks:</b> {stats.totalClicks}</p>

            <h4>Most Clicked URL</h4>
            {stats.mostClicked ? (
              <>
                <p><b>URL:</b> {stats.mostClicked.longUrl}</p>
                <p><b>Clicks:</b> {stats.mostClicked.clicks}</p>
              </>
            ) : (
              <p>No data available</p>
            )}
          </>
        ) : (
          <p>Loading stats...</p>
        )}
      </div>
    </div>
  );
}
