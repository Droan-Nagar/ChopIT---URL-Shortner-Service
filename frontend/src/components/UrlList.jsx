import React from "react";

const UrlList = ({ urls }) => (
  <ul className="mt-4 space-y-2">
    {urls.map((item) => (
      <li key={item.shortUrl} className="flex justify-between items-center">
        <span className="text-blue-700 underline">
          <a href={item.shortUrl} target="_blank" rel="noopener noreferrer">
            {item.shortUrl}
          </a>
        </span>
        <button
          className="bg-gray-700 text-white px-2 py-1 rounded"
          onClick={() => navigator.clipboard.writeText(item.shortUrl)}
        >
          Copy
        </button>
      </li>
    ))}
  </ul>
);

export default UrlList;