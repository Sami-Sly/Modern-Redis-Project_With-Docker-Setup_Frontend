"use client";
import React, { useEffect, useState } from 'react';
import RestaurantCard from '../../components/RestaurantCard';
import RestaurantForm from '../../components/RestaurantForm';
import { listRestaurants } from '../../services/restaurantsService';



export default function RestaurantsPage() {
const [list, setList] = useState<any[]>([]);
const [page, setPage] = useState(1);
async function load() {
const res = await listRestaurants(page, 10);
setList(res.data || res || []);
}
useEffect(()=>{ load(); }, [page]);
return (
<div className="space-y-4">
<h2 className="text-xl font-semibold">Restaurants</h2>
<div className="grid md:grid-cols-2 gap-4">
{list.map(r => <RestaurantCard key={r.id || r.name} r={r} />)}
</div>
<div className="p-4 border rounded"><h3 className="font-semibold">Add restaurant</h3><RestaurantForm onSuccess={(r)=>{ alert('Added'); load(); }} /></div>
</div>
);
}