import React from 'react';
import Link from 'next/link';


export default function RestaurantCard({ r } : { r: any }) {
return (
<div className="p-4 border rounded shadow-sm">
<h3 className="text-lg font-semibold">{r.name}</h3>
<p className="text-sm">{r.location}</p>
<div className="mt-2 flex gap-2">
<Link href={`/restaurants/${r.id}`} className="text-blue-600">View</Link>
</div>
</div>
);
}