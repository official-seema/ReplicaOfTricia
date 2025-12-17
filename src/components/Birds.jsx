import { motion } from "framer-motion";


export default function Birds({
  count = 4,     // number of birds
  zIndex = 20,   // place above or below content
}) {
  const birds = Array.from({ length: count });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ zIndex }}>
      {birds.map((_, i) => (
        <motion.img
          key={i}
          src="https://i.gifer.com/origin/8a/8acdeb337bdf67c098c997ce90b51cd2_w200.gif"
          className="absolute w-12 opacity-80"
          initial={{ x: -200, y: 50 + i * 80 }}
          animate={{
            x: [ -200, window.innerWidth + 200 ],
            y: [ 50 + i * 80, 20 + i * 60, 50 + i * 80 ],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
