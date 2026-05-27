type GeocodeResult = {
  lat: number;
  lng: number;
};

export async function geocodeAddress(query: string): Promise<GeocodeResult | null> {
  const trimmed = query.trim();
  if (!trimmed) {
    return null;
  }

  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("q", trimmed);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "1");
  url.searchParams.set("countrycodes", "us");

  try {
    const response = await fetch(url.toString(), {
      headers: { "User-Agent": "Subly/1.0 (local sublease app)" },
      next: { revalidate: 60 * 60 * 24 },
    });

    if (!response.ok) {
      return null;
    }

    const results = (await response.json()) as Array<{ lat: string; lon: string }>;
    if (results.length === 0) {
      return null;
    }

    return {
      lat: Number(results[0].lat),
      lng: Number(results[0].lon),
    };
  } catch {
    return null;
  }
}

export function buildLocationQuery(parts: {
  address?: string;
  city: string;
  state: string;
}): string {
  return [parts.address, parts.city, parts.state, "USA"].filter(Boolean).join(", ");
}
