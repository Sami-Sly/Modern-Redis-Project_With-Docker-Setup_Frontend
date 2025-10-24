import React, { useState } from 'react';
export default function ReviewForm({ onSubmit } : { onSubmit: (payload: any) => Promise<void> }) {
const [review, setReview] = useState('');
const [rating, setRating] = useState(5);
const [loading, setLoading] = useState(false);
async function submit(e: React.FormEvent) { e.preventDefault(); setLoading(true); await onSubmit({ review, rating }); setReview(''); setRating(5); setLoading(false); }
return (
<form onSubmit={submit} className="space-y-2">
<textarea value={review} onChange={e=>setReview(e.target.value)} className="w-full border p-2" />
<input type="number" value={rating} onChange={e=>setRating(Number(e.target.value))} min={1} max={5} className="border p-2" />
<button className="bg-green-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Submitting...' : 'Submit Review'}</button>
</form>
);
}