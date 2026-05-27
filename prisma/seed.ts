import { prisma } from "../src/lib/db";
import { DEFAULT_COVER_IMAGES } from "../src/lib/constants";

async function main() {
  await prisma.listing.deleteMany();

  await prisma.listing.createMany({
    data: [
      {
        title: "Private room near SJSU, May–August",
        description:
          "Spacious private room in a 3BR at The Verdant. Two female roommates, both grad students. In-unit laundry, pool, and gym. 10-min walk to San Jose State. Perfect for a summer internship downtown.",
        apartmentName: "The Verdant",
        city: "San Jose",
        state: "CA",
        address: "150 E San Fernando St",
        latitude: 37.3352,
        longitude: -121.8811,
        coverImageUrl: DEFAULT_COVER_IMAGES[0],
        monthlyRent: 1350,
        totalRoommates: 3,
        availableFrom: new Date("2026-05-15"),
        availableTo: new Date("2026-08-20"),
        contactName: "Priya M.",
        contactEmail: "priya.example@email.com",
        contactPhone: "408-555-0142",
        furnished: true,
        privateRoom: true,
        amenities: JSON.stringify(["In-unit laundry", "Pool", "Gym", "Near transit"]),
      },
      {
        title: "Furnished room at North Park, June–July",
        description:
          "Subleasing my room while I'm on a summer internship. North Park is a well-managed complex with covered parking and a fitness center. Looking for a clean, respectful subletter.",
        apartmentName: "North Park Apartments",
        city: "San Jose",
        state: "CA",
        address: "670 River Oak Pl, San Jose, CA",
        latitude: 37.3541,
        longitude: -121.9552,
        coverImageUrl: DEFAULT_COVER_IMAGES[1],
        monthlyRent: 1200,
        totalRoommates: 2,
        availableFrom: new Date("2026-06-01"),
        availableTo: new Date("2026-07-31"),
        contactName: "Alex T.",
        contactEmail: "alex.example@email.com",
        furnished: true,
        privateRoom: true,
        amenities: JSON.stringify(["Parking included", "Gym", "AC"]),
      },
      {
        title: "Shared 2BR at Park Place — budget-friendly",
        description:
          "Affordable shared room in a 2BR at Park Place. One roommate (software engineer, quiet). Great option if you're interning in Santa Clara or Sunnyvale and want to keep costs down.",
        apartmentName: "Park Place Apartments",
        city: "San Jose",
        state: "CA",
        address: "777 Montague Expy, San Jose, CA",
        latitude: 37.3969,
        longitude: -121.9018,
        coverImageUrl: DEFAULT_COVER_IMAGES[2],
        monthlyRent: 950,
        totalRoommates: 2,
        availableFrom: new Date("2026-05-20"),
        availableTo: new Date("2026-08-31"),
        contactName: "Jordan L.",
        contactEmail: "jordan.example@email.com",
        furnished: false,
        privateRoom: false,
        amenities: JSON.stringify(["Parking included", "Pet friendly"]),
      },
      {
        title: "Private room in Berkeley, summer sublease",
        description:
          "Large private room in a 4BR house-style apartment near UC Berkeley. Three roommates, all students. Utilities included in rent. Ideal for a summer research program or internship in the East Bay.",
        apartmentName: "Telegraph Flats",
        city: "Berkeley",
        state: "CA",
        address: "2420 Telegraph Ave, Berkeley, CA",
        latitude: 37.8682,
        longitude: -122.2585,
        coverImageUrl: DEFAULT_COVER_IMAGES[3],
        monthlyRent: 1450,
        totalRoommates: 4,
        availableFrom: new Date("2026-05-25"),
        availableTo: new Date("2026-08-15"),
        contactName: "Sam K.",
        contactEmail: "sam.example@email.com",
        contactPhone: "510-555-0198",
        furnished: true,
        privateRoom: true,
        amenities: JSON.stringify(["Utilities included", "Near transit"]),
      },
      {
        title: "Sunnyvale 2BR — entire room available",
        description:
          "Private bedroom in a modern 2BR at Madera. Close to major tech campuses. One roommate who travels often. Pool and EV charging on-site.",
        apartmentName: "Madera",
        city: "Sunnyvale",
        state: "CA",
        address: "820 E El Camino Real, Sunnyvale, CA",
        latitude: 37.3688,
        longitude: -122.0363,
        coverImageUrl: DEFAULT_COVER_IMAGES[4],
        monthlyRent: 1800,
        totalRoommates: 2,
        availableFrom: new Date("2026-06-01"),
        availableTo: new Date("2026-09-01"),
        contactName: "Chris W.",
        contactEmail: "chris.example@email.com",
        furnished: false,
        privateRoom: true,
        amenities: JSON.stringify(["Pool", "Gym", "Parking included", "AC"]),
      },
    ],
  });

  console.log("Seeded sample sublease listings.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
