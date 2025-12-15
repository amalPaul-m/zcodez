// src/pages/Home.jsx
import { motion } from "framer-motion";
import { varBgColor, varBgKenburns, varBgPan } from "../../assets/components/Animate/bgAnimate";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Features />
      <Banner />
    </div>
  );
}

function HeroSection() {
  return (
    <motion.section
      variants={varBgPan({
        duration: 8,
      }).top}
      animate="animate"
      className="h-screen flex items-center justify-center text-white"
    >
      <div className="text-center">
        <h1 className="text-5xl font-bold">Welcome Home</h1>
        <p className="mt-4 text-lg">Build smooth UI with Framer Motion</p>
      </div>
    </motion.section>
  );
}

function Features() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
      {[1, 2, 3].map((item) => (
        <motion.div
          key={item}
          variants={varBgColor({
            colors: ["#19dcea", "#b22cff"],
            duration: 2,
          })}
          whileHover="animate"
          className="h-40 rounded-xl flex items-center justify-center text-white cursor-pointer"
        >
          Feature {item}
        </motion.div>
      ))}
    </div>
  );
}

function Banner() {
  return (
    <motion.div
      variants={varBgKenburns({ duration: 10 }).top}
      animate="animate"
      className="relative h-96 overflow-hidden"
    >
      <img
        src="/banner.jpg"
        alt="banner"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </motion.div>
  );
}

<motion.button
  variants={varBgColor({
    colors: ["#22c55e", "#16a34a"],
    duration: 0.4,
  })}
  whileHover="animate"
  className="px-6 py-3 rounded-full text-white font-semibold"
>
  Get Started
</motion.button>
