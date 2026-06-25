"use client";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";

import { useRef } from "react";
import Image from "next/image";

const BlankSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    console.log("Progress:", v.toFixed(2));
  });

  const mountainY = useTransform(scrollYProgress, [0, 0.5, 1], [0, -400, 0]);
  const smoothMountainY = useSpring(mountainY, {
    stiffness: 180,
    damping: 28,
    mass: 0.6,
  });

  const springConfig = {
    stiffness: 90,
    damping: 25,
    mass: 1,
  };

  const cloud1YRaw = useTransform(scrollYProgress, [0.2, 0.55], [0, -400]);
  const cloud2YRaw = useTransform(scrollYProgress, [0.45, 0.9], [0, -500]);

  const cloud3YRaw = useTransform(scrollYProgress, [0.32, 0.72], [0, -600]);

  const cloud4YRaw = useTransform(scrollYProgress, [0.55, 1], [0, -700]);

  const cloud1Y = useSpring(cloud1YRaw, springConfig);
  const cloud2Y = useSpring(cloud2YRaw, springConfig);
  const cloud3Y = useSpring(cloud3YRaw, springConfig);
  const cloud4Y = useSpring(cloud4YRaw, springConfig);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen z-30 bg-white"
    >
      <div
        className="
    absolute
    top-0
    left-0
    w-full
    h-80
    bg-linear-to-b
    from-white
    to-transparent
    pointer-events-none
    z-5
  "
      />

      {/* Gunung Tengah */}
      <motion.div
        style={{ y: smoothMountainY }}
        className="absolute -top-139 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
      >
        <div className="relative w-0 md:w-370 aspect-4/3">
          <Image
            src="/img/mount-icon.png"
            alt="Gunung Tengah"
            fill
            className="object-contain"
            priority
          />
        </div>
      </motion.div>

      {/* Awan Kanan (Cloud 1) */}
      <motion.div
        style={{ y: cloud1Y }}
        className="absolute bottom-230 right-0 z-10 w-[1050] aspect-1083/858"
      >
        <Image
          src="/img/cloud-1-1.png"
          alt="Awan Kanan"
          fill
          className="object-contain opacity-90"
          priority
        />
      </motion.div>

      {/* Awan Kiri (Cloud 2) */}
      <motion.div
        style={{ y: cloud2Y }}
        className="absolute bottom-239 left-0 z-30 w-[1400] aspect-1402/683"
      >
        <Image
          src="/img/cloud-1-2.png"
          alt="Awan Kiri"
          fill
          className="object-contain opacity-90"
          priority
        />
      </motion.div>

      {/* Awan Kiri -2 (Cloud 3) */}
      <motion.div
        style={{ y: cloud3Y }}
        className="absolute bottom-239 left-90 z-31 w-[1400] aspect-1358/463"
      >
        <Image
          src="/img/cloud-1-3.png"
          alt="Awan Kiri 2"
          fill
          className="object-contain opacity-100"
          priority
        />
      </motion.div>
      {/* Awan kanan -2 (Cloud 4) */}
      <motion.div
        style={{ y: cloud4Y }}
        className="absolute bottom-239 right-0 z-31 w-[1100] aspect-797/392"
      >
        <Image
          src="/img/cloud-1-4.png"
          alt="Awan Kiri 2"
          fill
          className="object-contain opacity-100"
          priority
        />
      </motion.div>

      {/* Konten Section Putih Lainnya */}
      <div className="pt-40 px-8">
        <h2 className="text-3xl font-bold">Ini adalah Section Kedua</h2>
      </div>
    </section>
  );
};

export default BlankSection;
