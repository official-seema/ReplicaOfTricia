import { motion } from "framer-motion";

const blogs = [
  {
    title: "Top 10 Beautiful Places to Visit in 2025",
    desc: "Discover the most stunning destinations around the world you must add to your travel bucket list this year.",
    img: "https://cdn.suwalls.com/wallpapers/nature/foggy-mountains-46595-1920x1200.jpg",
    date: "Jan 5, 2025",
  },
  {
    title: "How to Travel on a Budget (Ultimate Guide)",
    desc: "Learn smart money-saving travel hacks so you can explore more without spending too much.",
    img: "https://mindisthemaster.com/wp-content/uploads/2019/04/10-simple-way-of-saving-money.jpg",
    date: "Dec 20, 2024",
  },
  {
    title: "Best Solo Travel Destinations for Women",
    desc: "Safe, peaceful and breathtaking destinations every woman should consider for a solo adventure.",
    img: "https://preview.redd.it/sri-lanka-has-been-ranked-no-1-in-the-best-places-for-solo-v0-cuonqvsng3sc1.jpeg?auto=webp&s=648472481cba6def4fd2c2b5e5e828b22e259374",
    date: "Nov 12, 2024",
  },
];

export default function Blogs() {
  return (
    <div className="min-h-screen bg-[#f2f9f7] px-6 py-16">
      {/* Page Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold text-center text-teal-700 mb-12"
      >
        Travel Blogs
      </motion.h1>

      {/* Blog Grid */}
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {blogs.map((blog, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            {/* Image */}
            <img
              src={blog.img}
              alt={blog.title}
              className="h-56 w-full object-cover"
            />

            {/* Content */}
            <div className="p-6">
              <p className="text-sm text-gray-500">{blog.date}</p>

              <h2 className="text-2xl font-semibold text-gray-800 mt-2">
                {blog.title}
              </h2>

              <p className="text-gray-600 mt-3">{blog.desc}</p>

              <button className="mt-4 px-5 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition">
                Read More →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
