import { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Ocean View Apartment",
    rating: 4.8,
    address: { city: "Lagos", country: "Nigeria" },
    image: "/images/ocean-view-1.jpg",
    images: [
      "/images/ocean-view-2.jpg",
      "/images/ocean-view-3.jpg",
      "/images/ocean-view-4.jpg"
    ],
    description: "A beautiful apartment with ocean view...",
    category: ["WiFi", "Kitchen", "Air Conditioning", "Pool"],
    price: 120,
    reviews: [
      { name: "Jane Doe", avatar: "/avatars/jane.jpg", rating: 5, comment: "Amazing stay!" },
      { name: "John Smith", avatar: "/avatars/john.jpg", rating: 4, comment: "Very comfortable" },
    ]
  }
];
