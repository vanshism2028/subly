export const TAGLINE = "Find your stay. Pass yours on.";
export const TAGLINE_SHORT = "Find stays. Pass leases.";

export const BOOKMARKS_STORAGE_KEY = "subly-bookmarks";
export const SESSION_COOKIE = "subly_session";

export const RADIUS_OPTIONS = [5, 10, 15, 25] as const;

export const DEFAULT_COVER_IMAGES = [
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
] as const;

export function getCoverImageUrl(url: string | null | undefined, index = 0): string {
  if (url) {
    return url;
  }
  return DEFAULT_COVER_IMAGES[index % DEFAULT_COVER_IMAGES.length];
}

export const AMENITY_OPTIONS = [
  "In-unit laundry",
  "Pool",
  "Gym",
  "Parking included",
  "Pet friendly",
  "AC",
  "Utilities included",
  "Near transit",
] as const;

export const POPULAR_CITIES = [
  "San Jose",
  "San Francisco",
  "Oakland",
  "Berkeley",
  "Palo Alto",
  "Santa Clara",
  "Sunnyvale",
  "Mountain View",
] as const;
