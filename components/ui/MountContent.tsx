// components/MountContent.tsx
"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function MountContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Animasi dari 0 ke -500 (bisa Anda ubah nanti)
  const mountY = useTransform(scrollYProgress, [0, 0.5], [0, -500], {
    clamp: true,
  });

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-white">
      <motion.div
        style={{ y: mountY }}
        className="absolute -top-139 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
      >
        <div className="relative w-370 aspect-4/3">
          <Image
            src="/img/mount-icon.png"
            alt="Gunung Tengah"
            fill
            className="object-contain"
            priority
          />
        </div>
      </motion.div>

      <div className="pt-40 px-8">
        <h2 className="text-3xl font-bold">Ini adalah Section Kedua</h2>
      </div>
    </section>
  );
}
