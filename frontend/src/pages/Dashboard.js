import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [longUrl, setLongUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [newShortUrl, setNewShortUrl] = useState("");

  useEffect(() => {
    axios.get("http://localhost:4000/api/all").then((res) => setUrls(res.data));
  }, []);

  const createShortUrl = async () => {
    const res = await axios.post("http://localhost:4000/api/create", {
      longUrl,
      customCode,
    });

    setNewShortUrl(res.data.shortUrl);
    axios.get("http://localhost:4000/api/all").then((res) => setUrls(res.data));
  };

  return (
    <div className="container">
      <h2 className="title">TinyLink Dashboard</h2>

      {/* Table */}
      <div className="card">
        <h3>Short Codes</h3>

        <table>
          <thead>
            <tr>
              <th>Short Code</th>
              <th>URL</th>
              <th>Clicks</th>
              <th>Last Clicked</th>
            </tr>
          </thead>

          <tbody>
            {urls.map((u) => (
              <tr key={u._id}>
                <td>{u.shortCode}</td>
                <td>
                  <a href={u.longUrl} target="_blank" rel="noreferrer">
                    {u.longUrl}
                  </a>
                </td>
                <td>{u.clicks}</td>
                <td>
                  {u.lastClicked
                    ? new Date(u.lastClicked).toLocaleString()
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Form */}
      <div className="card">
        <h3>Create New Short Link</h3>

        <input
          type="text"
          placeholder="Enter long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
        />

        <input
          type="text"
          placeholder="Custom code (optional)"
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
        />

        <button onClick={createShortUrl}>Shorten URL</button>

        {newShortUrl && (
          <p className="success">
            Short URL created:{" "}
            <a href={newShortUrl} target="_blank" rel="noreferrer">
              {newShortUrl}
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
