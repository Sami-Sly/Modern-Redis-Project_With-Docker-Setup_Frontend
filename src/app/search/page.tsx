"use client";
import React, { useState } from "react";
import { searchRestaurants } from "../../services/restaurantsService";
import RestaurantCard from "../../components/RestaurantCard";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState("");

  async function doSearch(e?: React.FormEvent) {
    e?.preventDefault();
    setError("");
    setResults([]);

    if (!q.trim()) return;

    try {
      const r = await searchRestaurants(q);
      const data = r?.data || r;

      // ✅ Ensure it's an array
      if (Array.isArray(data)) {
        setResults(data);
      } else {
        setError("No results found or invalid response format.");
      }
    } catch (err: any) {
      console.error("Search error:", err);
      setError("Something went wrong while searching.");
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Search</h2>

      <form onSubmit={doSearch} className="flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="border p-2 flex-1"
          placeholder="Search by name..."
        />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">
          Search
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {results.length > 0 ? (
          results.map((r) => (
            <RestaurantCard key={r.id || r.name} r={r} />
          ))
        ) : (
          !error && <p>No results yet.</p>
        )}
      </div>
    </div>
  );
}
