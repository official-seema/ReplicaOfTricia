import { motion } from "framer-motion";
import Movingclouds from "./Movingclouds";
import Header from "./Header";
import Birds from "./Birds";

export default function Hero() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative w-full min-h-screen overflow-hidden bg-linear-to-b from-[#dff4ef] to-[#c7e7e5]">
        <Header />

        {/* Animated Clouds */}
        <Movingclouds />

        {/* Background Image */}
      
      <div className="absolute inset-0 min-h-80 min-w-80 opacity-20 -z-10"
  style={{
    backgroundImage: `url("https://i.pinimg.com/736x/f1/7d/a2/f17da25fdc877f59d2a14b01798f1b6d.jpg")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
></div>

        {/* Small Heading */}
        <div className="pt-24 text-center">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-orange-600 font-semibold tracking-wide text-lg"
          >
            Discover the nature new travel
          </motion.p>
        </div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-5xl md:text-7xl font-bold text-gray-1000 mt-3 px-4"
        >
          Travel Today Discover The <br /> World
        </motion.h1>

        {/* Plane Animation */}
        <motion.img
          src="http://clipart-library.com/image_gallery/n820104.png"
          alt="plane"
          initial={{ x: -200 }}
          animate={{ x: [0, 20, -10, 30], y: [0, 100, 0, 5] }}
          transition={{ repeat: Infinity, duration: 6 }}
          className="absolute left-5 md:left-20 top-40 w-40 md:w-56 opacity-90"
        />

        {/* Hot Air Balloon */}
        <motion.img
          src="https://pngimg.com/d/air_balloon_PNG101133.png"
          alt="balloon"
          initial={{ y: 0 }}
          animate={{ y: [-12, 12, -12] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute right-5 md:right-20 top-32 w-32 md:w-48"
        />

        {/* Traveler Character */}
        <motion.img
          src="https://media.giphy.com/media/nWWayVr77ePQY/giphy.gif"
          alt="traveler"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] md:w-[450px] rounded-full"
        />

        {/* CLOUD 3 */}
        <motion.img
          src="https://static.vecteezy.com/system/resources/previews/048/105/842/non_2x/steam-white-clouds-special-effect-3d-rendering-isolated-transparent-background-png.png"
          className="absolute bottom-20 left-[-350px] w-[450px] opacity-35"
          animate={{ x: ["30%", "120%"] }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        />

        {/* Floating Circle */}
       

        {/* Birds Layer */}
        <Birds count={4} /> {/* FIXED placement */}
      </section>
    </>
  );
}
