'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { listRestaurantsByCuisine } from '@/services/restaurantsService';

export default function CuisineDetailsPage() {
  const { cuisine } = useParams();
  const [restaurants, setRestaurants] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const data = await listRestaurantsByCuisine(cuisine as string);
        setRestaurants(data || []);
      } catch (err: any) {
        setError(err.message || 'Failed to load restaurants');
      } finally {
        setLoading(false);
      }
    };

    if (cuisine) fetchRestaurants();
  }, [cuisine]);

  if (loading) return <p className="p-6">Loading restaurants...</p>;
  if (error) return <p className="p-6 text-red-500">Error: {error}</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 capitalize">
        {cuisine} Restaurants 🍖
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {restaurants.length === 0 ? (
          <p>No restaurants found for {cuisine}.</p>
        ) : (
          restaurants.map((r, i) => (
            <div
              key={i}
              className="p-4 border rounded-lg shadow hover:shadow-lg transition"
            >
              <h2 className="font-semibold text-lg">{r}</h2>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
