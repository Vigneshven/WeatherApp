"use client";

import { useState } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");

  function handleSearch() {
    if (!city.trim()) {
      alert("Please enter a city name.");
      return;
    }
    setSearchCity(city.trim());
  }
  return (
    <main className="min-h-screen flex justify-center items-center p-5">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Weather Assistent</h1>
          <p className="text-slate-800">Check the weather for any city</p>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter a city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
            className="flex-1 border border-slate-100 rounded-lg px-4 py-2 outline-none"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-300 rounded-lg px-6"
          >
            Search
          </button>
        </div>
        {searchCity && (
          <div className="mt-8 text-center bg-slate-50 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-slate-500">
              {searchCity}
            </h2>
            <p className="text-slate-800 mt-2">
              Weather information for {searchCity}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
