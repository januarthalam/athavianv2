// components/ui/Hero/Hero.tsx
import Image from "next/image";

const Hero = () => {
  return (
    <section
      className="relative w-full h-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: "url('/img/bg-01.png')" }}
    >
      {/* Layer Konten (Teks) - Z-Index lebih tinggi agar di depan gunung */}
      <div className="relative z-15 text-center px-4 -mt-18">
        <h1 className="text-5xl md:text-[95px] font-semibold text-dark mb-6 leading-tight">
          Kembangkan Potensi <br />
          <span className="text-gradient">Bisnis Anda</span>
        </h1>
      </div>

      {/* Gunung Kanan */}

      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {/* Div Penempatan: Ini yang kita geser ke kanan tanpa merusak lebar layout */}
        <div className="relative w-full h-full bottom-[-4] translate-x-42.5">
          <Image
            src="/img/mount-bg.png"
            alt="Gunung Kanan"
            fill
            className="object-contain object-bottom scale-[0.95] translate-y-5"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
