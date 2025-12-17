import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-[#f3faf8] px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-teal-700"
        >
          About Us
        </motion.h1>

        <p className="mt-6 text-gray-600 leading-7 text-lg">
          We are a passionate travel community dedicated to helping people explore the world.  
          From mountains to beaches, our mission is to bring you the best travel guides, tips,
          and experiences so you can travel confidently and comfortably.
        </p>

        <img
          src="https://logos.flamingtext.com/Name-Logos/Tricia-design-girls-name.png"
          className="w-full mt-10 rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
}
