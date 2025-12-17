import React from 'react';

export default function TourCard({ tour }) {

  function handleClick() {
    alert("Booked: " + tour.title);
  }

  return (
    <article className="border rounded-lg p-4 shadow-sm hover:shadow-md">
      <img
        src={tour.image}
        alt={tour.title}
        className="w-full h-40 object-cover rounded-md"
      />

      <h3 className="mt-3 font-semibold text-lg">{tour.title}</h3>
      <p className="text-sm text-gray-600 mt-1">
        {tour.days} days • {tour.location}
      </p>

      <div className="mt-3 flex items-center justify-between">
        <div className="text-lg font-bold">₹{tour.price}</div>

        <button
          onClick={handleClick}
          className="px-3 py-1 border rounded-md hover:bg-blue-600 hover:text-white"
        >
          Book Now
        </button>
      </div>
    </article>
  );
}
