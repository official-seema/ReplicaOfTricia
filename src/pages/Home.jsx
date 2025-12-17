import React from "react";
import TourCard from "../components/TourCard";
import Hero from "../components/Hero";
import App from "../App";

const sampleTours = [
  {
    id: 1,
    title: "Himalayan Escape",
    days: 5,
    location: "Manali",
    price: 12000,
    image: "https://picsum.photos/seed/1/800/400",
  },
  {
    id: 2,
    title: "Kerala Backwaters",
    days: 3,
    location: "Alleppey",
    price: 8000,
    image: "https://picsum.photos/seed/2/800/400",
  },
  {
    id: 3,
    title: "Desert Adventure",
    days: 2,
    location: "Jaisalmer",
    price: 6000,
    image: "https://picsum.photos/seed/3/800/400",
  },
];

export function Home() {
  return (
    <>
      <Hero />
      
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Popular Tours</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleTours.map((t) => (
            <TourCard key={t.id} tour={t} />
          ))}
        </div>
      </section>
    </>
  );
}
