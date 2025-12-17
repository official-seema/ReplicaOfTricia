import React from 'react'
import TourCard from '../components/TourCard'


const tours = Array.from({ length: 9 }).map((_, i) => ({
id: i + 1,
title: `Tour ${i + 1}`,
days: 2 + (i % 5),
location: ['Rishikesh', 'Goa', 'Darjeeling', 'Varanasi'][i % 4],
price: 4000 + i * 500,
image: `https://picsum.photos/seed/t${i}/800/400`
}))


export default function Tours() {
return (
<section className="container mx-auto px-4 py-12">
<h1 className="text-3xl font-bold mb-6">All Tours</h1>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
{tours.map(t => <TourCard key={t.id} tour={t} />)}
</div>
</section>
)
}