import React, { useState } from 'react';
import type { Restaurant } from '../types';


export default function RestaurantForm({ onSuccess }: { onSuccess: (r: any) => void }) {
const [name, setName] = useState('');
const [location, setLocation] = useState('');
const [cuisines, setCuisines] = useState('');
const [loading, setLoading] = useState(false);


async function submit(e: React.FormEvent) {
e.preventDefault();
setLoading(true);
try {
const payload: Restaurant = { name, location, cuisines: cuisines.split(',').map(s=>s.trim()).filter(Boolean) };
const res = await fetch((process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7000') + '/restaurants', {
method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
});
const json = await res.json();
onSuccess(json.data || json);
} catch (err) {
alert((err as Error).message);
} finally { setLoading(false); }
}


return (
<form onSubmit={submit} className="space-y-2">
<input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="border p-2 w-full" />
<input value={location} onChange={e=>setLocation(e.target.value)} placeholder="location or lng,lat" className="border p-2 w-full" />
<input value={cuisines} onChange={e=>setCuisines(e.target.value)} placeholder="comma separated cuisines" className="border p-2 w-full" />
<button className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Adding...' : 'Add Restaurant'}</button>
</form>
);
}