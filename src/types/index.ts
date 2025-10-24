export type Restaurant = {
name: string;
location: string; // for backend you store coords as "lng,lat" but API accepts any string
cuisines: string[];
};


export type RestaurantDetails = {
links: { name: string; url: string }[];
contact: { phone: string; email: string };
};


export type Review = {
review: string;
rating: number;
};