import { Restaurant, RestaurantDetails, Review } from '@/types';
import { apiFetch } from '../utils/fetcher';

export async function addRestaurant(payload: Restaurant) {
return await apiFetch('/restaurants', {
method: 'POST',
body: JSON.stringify(payload),
});
}


export async function getRestaurant(id: string) {
return await apiFetch(`/restaurants/${id}`);
}


export async function addRestaurantDetails(id: string, payload: RestaurantDetails) {
return await apiFetch(`/restaurants/${id}/details`, {
method: 'POST',
body: JSON.stringify(payload),
});
}


export async function getRestaurantDetails(id: string) {
return await apiFetch(`/restaurants/${id}/details`);
}


export async function addReview(restaurantId: string, payload: Review) {
return await apiFetch(`/restaurants/${restaurantId}/reviews`, {
method: 'POST',
body: JSON.stringify(payload),
});
}


export async function listReviews(restaurantId: string, page = 1, limit = 10) {
return await apiFetch(`/restaurants/${restaurantId}/reviews?page=${page}&limit=${limit}`);
}


export async function deleteReview(restaurantId: string, reviewId: string) {
return await apiFetch(`/restaurants/${restaurantId}/reviews/${reviewId}`, { method: 'DELETE' });
}


export async function getWeather(restaurantId: string) {
return await apiFetch(`/restaurants/${restaurantId}/weather`);
}



export async function searchRestaurants(q: string) {
return await apiFetch(`/restaurants/search?q=${encodeURIComponent(q)}`);
}


export async function listCuisines() {
  const res = await apiFetch('/cuisines');
  return res.data; // ✅ unwrap here
}

export async function listRestaurantsByCuisine(cuisine: string) {
  const res = await apiFetch(`/cuisines/${encodeURIComponent(cuisine)}`);
  return res.data; // ✅ unwrap here
}


export async function listRestaurants(page = 1, limit = 10) {
  return await apiFetch(`/restaurants?page=${page}&limit=${limit}`);
}
