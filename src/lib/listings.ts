import { prisma } from "@/lib/db";
import { distanceMiles } from "@/lib/distance";
import { buildLocationQuery, geocodeAddress } from "@/lib/geocode";
import type { CreateListingInput, Listing, ListingFilters } from "@/lib/types";

function serializeListing(
  listing: {
    id: string;
    title: string;
    description: string;
    apartmentName: string;
    city: string;
    state: string;
    address: string | null;
    latitude: number | null;
    longitude: number | null;
    coverImageUrl: string | null;
    monthlyRent: number;
    totalRoommates: number;
    availableFrom: Date;
    availableTo: Date;
    contactName: string;
    contactEmail: string;
    contactPhone: string | null;
    furnished: boolean;
    privateRoom: boolean;
    amenities: string;
    createdAt: Date;
    updatedAt: Date;
  },
  distance?: number,
): Listing {
  return {
    ...listing,
    amenities: JSON.parse(listing.amenities) as string[],
    availableFrom: listing.availableFrom.toISOString(),
    availableTo: listing.availableTo.toISOString(),
    createdAt: listing.createdAt.toISOString(),
    updatedAt: listing.updatedAt.toISOString(),
    ...(distance !== undefined && { distanceMiles: distance }),
  };
}

function applyRadiusFilter(
  listings: Listing[],
  lat: number,
  lng: number,
  radiusMiles: number,
): Listing[] {
  const filtered: Listing[] = [];

  for (const listing of listings) {
    if (listing.latitude == null || listing.longitude == null) {
      continue;
    }

    const miles = distanceMiles(lat, lng, listing.latitude, listing.longitude);
    if (miles > radiusMiles) {
      continue;
    }

    filtered.push({
      ...listing,
      distanceMiles: Math.round(miles * 10) / 10,
    });
  }

  return filtered.sort((a, b) => (a.distanceMiles ?? 0) - (b.distanceMiles ?? 0));
}

export async function getListings(filters: ListingFilters = {}): Promise<Listing[]> {
  if (filters.ids && filters.ids.length > 0) {
    const listings = await prisma.listing.findMany({
      where: { id: { in: filters.ids } },
      orderBy: { createdAt: "desc" },
    });
    return listings.map((listing) => serializeListing(listing));
  }

  const monthlyRentFilter =
    filters.minRent !== undefined || filters.maxRent !== undefined
      ? {
          ...(filters.minRent !== undefined && { gte: filters.minRent }),
          ...(filters.maxRent !== undefined && { lte: filters.maxRent }),
        }
      : undefined;

  const listings = await prisma.listing.findMany({
    where: {
      ...(filters.city && {
        city: { contains: filters.city },
      }),
      ...(monthlyRentFilter && { monthlyRent: monthlyRentFilter }),
      ...(filters.maxRoommates !== undefined && {
        totalRoommates: { lte: filters.maxRoommates },
      }),
      ...(filters.availableFrom && {
        availableTo: { gte: new Date(filters.availableFrom) },
      }),
      ...(filters.availableTo && {
        availableFrom: { lte: new Date(filters.availableTo) },
      }),
      ...(filters.furnished !== undefined && { furnished: filters.furnished }),
      ...(filters.privateRoom !== undefined && { privateRoom: filters.privateRoom }),
    },
    orderBy: { createdAt: "desc" },
  });

  const serialized = listings.map((listing) => serializeListing(listing));

  if (
    filters.internshipLat !== undefined &&
    filters.internshipLng !== undefined &&
    filters.radiusMiles !== undefined
  ) {
    return applyRadiusFilter(
      serialized,
      filters.internshipLat,
      filters.internshipLng,
      filters.radiusMiles,
    );
  }

  return serialized;
}

export async function getListingById(id: string): Promise<Listing | null> {
  const listing = await prisma.listing.findUnique({ where: { id } });
  return listing ? serializeListing(listing) : null;
}

export async function createListing(input: CreateListingInput): Promise<Listing> {
  const locationQuery = buildLocationQuery({
    address: input.address,
    city: input.city,
    state: input.state,
  });
  const coords = await geocodeAddress(locationQuery);

  const listing = await prisma.listing.create({
    data: {
      ...input,
      coverImageUrl: input.coverImageUrl || null,
      amenities: JSON.stringify(input.amenities),
      latitude: coords?.lat ?? null,
      longitude: coords?.lng ?? null,
    },
  });

  return serializeListing(listing);
}

export async function resolveInternshipFilters(
  internshipAddress?: string,
  radiusMiles?: number,
): Promise<Pick<ListingFilters, "internshipLat" | "internshipLng" | "radiusMiles">> {
  if (!internshipAddress || !radiusMiles) {
    return {};
  }

  const coords = await geocodeAddress(internshipAddress);
  if (!coords) {
    return {};
  }

  return {
    internshipLat: coords.lat,
    internshipLng: coords.lng,
    radiusMiles,
  };
}
