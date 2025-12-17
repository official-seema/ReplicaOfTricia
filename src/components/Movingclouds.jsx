import { motion } from "framer-motion";

export default function Movingclouds() {
  const cloudSrc =
    "https://static.vecteezy.com/system/resources/previews/048/105/842/non_2x/steam-white-clouds-special-effect-3d-rendering-isolated-transparent-background-png.png";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">

      {/* CLOUD 1 – Top Left */}
      <motion.img
        src={cloudSrc}
        className="absolute top-10 left-[-300px] w-[350px] opacity-45"
        animate={{ x: ["20%", "500%"] }}
        transition={{ duration: 160, ease: "linear", repeat: Infinity }}
      />
      <br/>
      {/* CLOUD 2 – Upper Middle */}
      <motion.img
        src={cloudSrc}
        className="absolute top-32 left-[-350px] right-[330px] w-[280px] opacity-40"
        animate={{ x: ["25%", "500%"] }}
        transition={{ duration: 140, ease: "linear", repeat: Infinity }}
      />
      <br/>
      {/* CLOUD 3 – Center */}
      <motion.img
        src={cloudSrc}
        className="absolute top-1/2 left-[-400px] w-[320px] opacity-50"
        animate={{ x: ["25%", "500%"] }}
        transition={{ duration: 120, ease: "linear", repeat: Infinity }}
      />
      <br/>
      {/* CLOUD 4 – Lower Middle */}
      <motion.img
        src={cloudSrc}
        className="absolute bottom-1/3 right-[-350px] w-[300px] opacity-35"
        animate={{ x: ["25%", "500%"] }}
        transition={{ duration: 110, ease: "linear", repeat: Infinity }}
      />
      <br/>
      {/* CLOUD 5 – Bottom */}
      <motion.img
        src={cloudSrc}
        className="absolute bottom-10 right-[-300px] w-[360px] opacity-40"
        animate={{ x: ["30%", "500%"] }}
        transition={{ duration: 150, ease: "linear", repeat: Infinity }}
      />
      <br/>
      {/* CLOUD 6 – BIG Soft Cloud */}
      <motion.img
        src={cloudSrc}
        className="absolute top-1/4 right-[-450px] w-[500px] opacity-30 blur-sm"
        animate={{ x: ["50%", "500%"] }}
        transition={{ duration: 170, ease: "linear", repeat: Infinity }}
      />
    </div>
  );
}
