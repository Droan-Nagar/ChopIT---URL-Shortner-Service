import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_BASE_URL = "http://localhost:5000"; // Change if your backend uses different port

interface UrlResponse {
  shortUrl: string;
  originalUrl?: string;
}

function App() {
  const [longUrl, setLongUrl] = useState<string>("");
  const [shortUrls, setShortUrls] = useState<UrlResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/url`, {
        url: longUrl,
      });

      setShortUrls([res.data, ...shortUrls]);
      setLongUrl("");
    } catch (err) {
      setError("Failed to shorten URL. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", fontFamily: "Arial" }}>
      <h1>ChopIT URL Shortener</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Enter long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Shorten"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul style={{ marginTop: "20px" }}>
        {shortUrls.map((item, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <a href={item.shortUrl} target="_blank" rel="noreferrer">
              {item.shortUrl}
            </a>
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => navigator.clipboard.writeText(item.shortUrl)}
            >
              Copy
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;