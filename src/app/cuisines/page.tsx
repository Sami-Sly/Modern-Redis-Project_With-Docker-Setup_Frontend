'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { listCuisines } from '@/services/restaurantsService';

export default function CuisinesPage() {
  const [cuisines, setCuisines] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCuisines = async () => {
      try {
        const data = await listCuisines(); // ✅ now always returns array
        setCuisines(Array.isArray(data) ? data : data?.cuisines || []);
      } catch (err: any) {
        setError(err.message || 'Failed to load cuisines');
      } finally {
        setLoading(false);
      }
    };

    fetchCuisines();
  }, []);

  if (loading) return <p className="p-6">Loading cuisines...</p>;
  if (error) return <p className="p-6 text-red-500">Error: {error}</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">All Cuisines 🍽️</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {cuisines.length === 0 ? (
          <p>No cuisines found.</p>
        ) : (
          cuisines.map((cuisine) => (
            <Link
              key={cuisine}
              href={`/cuisines/${encodeURIComponent(cuisine)}`}
              className="block p-4 border rounded-lg hover:bg-gray-100 transition text-center font-medium"
            >
              {cuisine}
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
