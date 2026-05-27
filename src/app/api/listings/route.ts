import { NextRequest, NextResponse } from "next/server";
import { createListing, getListings, resolveInternshipFilters } from "@/lib/listings";
import type { CreateListingInput, ListingFilters } from "@/lib/types";

function parseFilters(searchParams: URLSearchParams): ListingFilters {
  const furnished = searchParams.get("furnished");
  const privateRoom = searchParams.get("privateRoom");
  const ids = searchParams.get("ids");

  return {
    ...(ids && { ids: ids.split(",").filter(Boolean) }),
    city: searchParams.get("city") || undefined,
    minRent: searchParams.get("minRent")
      ? Number(searchParams.get("minRent"))
      : undefined,
    maxRent: searchParams.get("maxRent")
      ? Number(searchParams.get("maxRent"))
      : undefined,
    maxRoommates: searchParams.get("maxRoommates")
      ? Number(searchParams.get("maxRoommates"))
      : undefined,
    availableFrom: searchParams.get("availableFrom") || undefined,
    availableTo: searchParams.get("availableTo") || undefined,
    furnished: furnished === null ? undefined : furnished === "true",
    privateRoom: privateRoom === null ? undefined : privateRoom === "true",
  };
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const filters = parseFilters(searchParams);

  if (!filters.ids) {
    const internshipFilters = await resolveInternshipFilters(
      searchParams.get("internshipAddress") || undefined,
      searchParams.get("radiusMiles")
        ? Number(searchParams.get("radiusMiles"))
        : undefined,
    );
    Object.assign(filters, internshipFilters);
  }

  const listings = await getListings(filters);
  return NextResponse.json(listings);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CreateListingInput;

    if (
      !body.title ||
      !body.description ||
      !body.apartmentName ||
      !body.city ||
      !body.contactName ||
      !body.contactEmail ||
      !body.availableFrom ||
      !body.availableTo ||
      body.monthlyRent <= 0 ||
      body.totalRoommates < 1
    ) {
      return NextResponse.json(
        { error: "Missing or invalid required fields." },
        { status: 400 },
      );
    }

    const listing = await createListing(body);
    return NextResponse.json(listing, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create listing." },
      { status: 500 },
    );
  }
}
