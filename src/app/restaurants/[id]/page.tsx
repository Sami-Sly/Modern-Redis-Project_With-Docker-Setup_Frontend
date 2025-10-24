// 'use client';
// import React, { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import {
//   getRestaurant,
//   listReviews,
//   addReview,
//   deleteReview,
//   getWeather,
//   addRestaurantDetails,
// } from '../../../services/restaurantsService';
// import ReviewForm from '../../../components/ReviewForm';

// export default function RestaurantDetailsPage({ params }: { params: { id: string } }) {


//   const { id } = params;
//   const router = useRouter();

//   const [restaurant, setRestaurant] = useState<any>(null);
//   const [reviews, setReviews] = useState<any[]>([]);
//   const [weather, setWeather] = useState<any>(null);

//   // ✅ Load restaurant + reviews
//   async function load() {
//     if (!id) return;
//     const res = await getRestaurant(id as string);
//     const rev = await listReviews(id as string);
//     setRestaurant(res);
//     setReviews(rev.data || rev || []);
//   }

//   // ✅ Submit review
//   async function submitReview(data: any) {
//     if (!id) return;
//     await addReview(id as string, data);
//     await load();
//   }

//   // ✅ Remove review
//   async function removeReview(reviewId: string) {
//     if (!id) return;
//     await deleteReview(id as string, reviewId);
//     await load();
//   }

//   // ✅ Add or update details
//   async function submitDetails(payload: any) {
//     if (!id) return;
//     await addRestaurantDetails(id as string, payload);
//     await load();
//   }

//   // ✅ Show weather info
// async function showWeather() {
//   if (!id) return;
//   const res = await getWeather(id as string);
//   const data = res.data; // ✅ your backend wraps data inside "data"

//   setWeather({
//     temp: ((data.main.temp - 32) * 5) / 9, // convert F → °C
//     humidity: data.main.humidity,
//     condition: data.weather?.[0]?.description,
//     windSpeed: data.wind?.speed,
//   });
// }


//   useEffect(() => {
//     if (id) load();
//   }, [id]);

//   return (
//     <div className="space-y-4">
//       <h2 className="text-xl font-semibold">
//         {restaurant?.name || 'Loading...'}
//       </h2>
//       <p>{restaurant?.location}</p>

//       {/* Cuisines */}
//       <div>
//         <h3 className="font-semibold">Cuisines</h3>
//         <div className="flex gap-2 flex-wrap">
//           {(restaurant?.cuisines || []).map((c: any) => (
//             <span
//               key={c}
//               className="px-2 py-1 border rounded bg-gray-50 text-sm"
//             >
//               {c}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Add Review */}
//       <div className="p-4 border rounded">
//         <h3 className="font-semibold">Add Review</h3>
//         <ReviewForm onSubmit={submitReview} />
//       </div>

//       {/* Reviews List */}
//       <div>
//         <h3 className="font-semibold">Reviews</h3>
//         {reviews.map((r) => (
//           <div key={r.id} className="border p-2 rounded my-2">
//             <div className="flex justify-between">
//               <strong>{r.rating}★</strong>
//               <button
//                 className="text-red-500 hover:underline"
//                 onClick={() => removeReview(r.id)}
//               >
//                 Delete
//               </button>
//             </div>
//             <p>{r.review}</p>
//           </div>
//         ))}
//       </div>

//       {/* Weather Section */}
//       <div className="p-4 border rounded">
//         <button
//           onClick={showWeather}
//           className="px-4 py-2 bg-sky-600 text-white rounded hover:bg-sky-700"
//         >
//           Show Weather
//         </button>
// {weather && (
//   <div className="mt-4 bg-gray-100 p-4 rounded shadow-sm">
//     <div className=' text-black'>

//     <h4 className="font-semibold mb-2">Current Weather 🌦️</h4>
//     <p>Temperature: {weather.temp.toFixed(1)}°C</p>
//     <p>Condition: {weather.condition}</p>
//     <p>Humidity: {weather.humidity}%</p>
//     <p>Wind Speed: {weather.windSpeed} m/s</p>
//     </div>
//   </div>
// )}

//       </div>

//       {/* Details Form */}
//       <div className="p-4 border rounded">
//         <h3 className="font-semibold">Add / Edit Details</h3>
//         <DetailsForm onSubmit={submitDetails} />
//       </div>
//     </div>
//   );
// }

// // ✅ Subform for restaurant details
// function DetailsForm({ onSubmit }: { onSubmit: (p: any) => void }) {
//   const [phone, setPhone] = useState('');
//   const [email, setEmail] = useState('');
//   const [links, setLinks] = useState('');

//   function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     onSubmit({
//       contact: { phone, email },
//       links: links
//         .split(',')
//         .filter(Boolean)
//         .map((s) => ({ name: s.trim(), url: s.trim() })),
//     });
//   }

//   return (
//     <form onSubmit={handleSubmit} className="space-y-2">
//       <input
//         value={phone}
//         onChange={(e) => setPhone(e.target.value)}
//         placeholder="Phone"
//         className="w-full border p-2 rounded"
//       />
//       <input
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         placeholder="Email"
//         className="w-full border p-2 rounded"
//       />
//       <input
//         value={links}
//         onChange={(e) => setLinks(e.target.value)}
//         placeholder="Comma separated link names"
//         className="w-full border p-2 rounded"
//       />
//       <button
//         type="submit"
//         className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
//       >
//         Save Details
//       </button>
//     </form>
//   );
// }


'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  getRestaurant,
  listReviews,
  addReview,
  deleteReview,
  getWeather,
  addRestaurantDetails,
  getRestaurantDetails, // ✅ added
} from '../../../services/restaurantsService';
import ReviewForm from '../../../components/ReviewForm';

export default function RestaurantDetailsPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const router = useRouter();

  const [restaurant, setRestaurant] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [weather, setWeather] = useState<any>(null);
  const [details, setDetails] = useState<any>(null); // ✅ new state

  // ✅ Load everything (restaurant, reviews, details)
  async function load() {
    if (!id) return;
    const res = await getRestaurant(id);
    const rev = await listReviews(id);
    const det = await getRestaurantDetails(id); // ✅ fetch details

    setRestaurant(res);
    setReviews(rev.data || rev || []);
    setDetails(det.data || det || null); // ✅ unwrap response
  }

  // ✅ Submit review
  async function submitReview(data: any) {
    if (!id) return;
    await addReview(id, data);
    await load();
  }

  // ✅ Remove review
  async function removeReview(reviewId: string) {
    if (!id) return;
    await deleteReview(id, reviewId);
    await load();
  }

  // ✅ Add or update details
  async function submitDetails(payload: any) {
    if (!id) return;
    await addRestaurantDetails(id, payload);
    const det = await getRestaurantDetails(id);
    setDetails(det.data || det);
  }

  // ✅ Show weather
  async function showWeather() {
    if (!id) return;
    const res = await getWeather(id);
    const data = res.data;
    setWeather({
      temp: ((data.main.temp - 32) * 5) / 9,
      humidity: data.main.humidity,
      condition: data.weather?.[0]?.description,
      windSpeed: data.wind?.speed,
    });
  }

  useEffect(() => {
    if (id) load();
  }, [id]);

  return (
    <div className="space-y-6">
      {/* Restaurant Info */}
      <div>
        <h2 className="text-2xl font-semibold">{restaurant?.name || 'Loading...'}</h2>
        <p className="text-gray-600">{restaurant?.location}</p>
      </div>

      {/* Cuisines */}
      <div>
        <h3 className="font-semibold">Cuisines</h3>
        <div className="flex gap-2 flex-wrap">
          {(restaurant?.cuisines || []).map((c: string) => (
            <span
              key={c}
              className="px-2 py-1 border rounded bg-gray-50 text-sm"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Add Review */}
      <div className="p-4 border rounded">
        <h3 className="font-semibold">Add Review</h3>
        <ReviewForm onSubmit={submitReview} />
      </div>

      {/* Reviews List */}
      <div>
        <h3 className="font-semibold mb-2">Reviews</h3>
        {reviews.length === 0 && <p>No reviews yet.</p>}
        {reviews.map((r) => (
          <div key={r.id} className="border p-2 rounded my-2">
            <div className="flex justify-between">
              <strong>{r.rating}★</strong>
              <button
                className="text-red-500 hover:underline"
                onClick={() => removeReview(r.id)}
              >
                Delete
              </button>
            </div>
            <p>{r.review}</p>
          </div>
        ))}
      </div>

      {/* Weather */}
      <div className="p-4 border rounded">
        <button
          onClick={showWeather}
          className="px-4 py-2 bg-sky-600 text-white rounded hover:bg-sky-700"
        >
          Show Weather
        </button>

        {weather && (
          <div className="mt-4 bg-gray-100 p-4 rounded shadow-sm text-black">
            <h4 className="font-semibold mb-2">Current Weather 🌦️</h4>
            <p>Temperature: {weather.temp.toFixed(1)}°C</p>
            <p>Condition: {weather.condition}</p>
            <p>Humidity: {weather.humidity}%</p>
            <p>Wind Speed: {weather.windSpeed} m/s</p>
          </div>
        )}
      </div>

      {/* ✅ Details Form */}
      <div className="p-4 border rounded">
        <h3 className="font-semibold mb-2">Add / Edit Details</h3>
        <DetailsForm onSubmit={submitDetails} existing={details} />
      </div>

      {/* ✅ Display Existing Details */}
      {details && (
        <div className="p-4 border rounded bg-gray-50">
          <div className='text-black'>

          <h3 className="font-semibold mb-2">Restaurant Details</h3>
          <p>
            <strong>Phone:</strong> {details.contact?.phone || 'N/A'}
          </p>
          <p>
            <strong>Email:</strong> {details.contact?.email || 'N/A'}
          </p>
          <div className="mt-2">
            <strong>Links:</strong>
            <ul className="list-disc ml-5">
              {(details.links || []).map((l: any, i: number) => (
                <li key={i}>
                  <a
                    href={l.url}
                    target="_blank"
                    className="text-indigo-600 hover:underline"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          </div>

        </div>
      )}
    </div>
  );
}

// ✅ Details Form Component
function DetailsForm({
  onSubmit,
  existing,
}: {
  onSubmit: (p: any) => void;
  existing?: any;
}) {
  const [phone, setPhone] = useState(existing?.contact?.phone || '');
  const [email, setEmail] = useState(existing?.contact?.email || '');
  const [links, setLinks] = useState(
    existing?.links?.map((l: any) => `${l.name},${l.url}`).join('; ') || ''
  );

  useEffect(() => {
    if (existing) {
      setPhone(existing.contact?.phone || '');
      setEmail(existing.contact?.email || '');
      setLinks(
        existing.links?.map((l: any) => `${l.name},${l.url}`).join('; ') || ''
      );
    }
  }, [existing]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const linkPairs = links
      .split(';')
      .map((pair:any) => pair.trim())
      .filter(Boolean)
      .map((pair:any) => {
        const [name, url] = pair.split(',').map((s:any) => s.trim());
        return { name, url };
      });

    onSubmit({
      contact: { phone, email },
      links: linkPairs,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone"
        className="w-full border p-2 rounded"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full border p-2 rounded"
      />
      <textarea
        value={links}
        onChange={(e) => setLinks(e.target.value)}
        placeholder="Links (format: name,url; name,url)"
        className="w-full border p-2 rounded"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        Save Details
      </button>
    </form>
  );
}
