import React, { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";

const ShortenForm = ({ onNewUrl }) => {
  const [longUrl, setLongUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE_URL}/api/urls`, { url: longUrl });
      onNewUrl(res.data);
      setLongUrl("");
    } catch (error) {
      console.error(error);
      alert("Failed to shorten URL");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="Enter long URL"
        className="border rounded p-2 flex-grow"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Shorten
      </button>
    </form>
  );
};

export default ShortenForm;