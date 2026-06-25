// components/ui/Navbar/Navbar.tsx
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="absolute top-0 w-full z-50 px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-6 text-white">
        {/* Logo */}
        <div className="flex items-center">
          <a href="/">
            <Image
              src="/img/brand.png" // Pastikan nama file di folder public/img/ adalah logo.png
              alt="ARTHAVIAN Logo"
              width={36} // Lebar awal
              height={39} // Tinggi awal
              className="w-9 h-auto object-contain" // w-32 (128px) agar ukurannya pas
              priority
            />
          </a>
        </div>

        {/* Menu */}
        <ul className="flex gap-12 font-light text-sm items-center">
          {/* Menggunakan text-sm (lebih kecil) dan gap-12 (lebih luas) */}
          <li className="text-[#1F2A44]/70 hover:text-[#1F2A44] hover:font-normal transition-all cursor-pointer">
            Home
          </li>
          <li className="text-[#1F2A44]/70 hover:text-[#1F2A44] hover:font-normal transition-all cursor-pointer">
            Layanan
          </li>
          <li className="text-[#1F2A44]/70 hover:text-[#1F2A44] hover:font-normal transition-all cursor-pointer">
            Produk
          </li>
          <li className="text-[#1F2A44]/70 hover:text-[#1F2A44] hover:font-normal transition-all cursor-pointer">
            Kontak
          </li>
          <li className="text-[#1F2A44]/70 hover:text-[#1F2A44] hover:font-normal transition-all cursor-pointer">
            Tentang Kami
          </li>
        </ul>

        {/* Button */}
        {/* Button Login (Solid Fill) */}
        {/* Button Login (Solid Fill & Font Kecil) */}
        <button className="bg-[#4F8EF7] text-white px-7 py-2 rounded-full font-light text-[13px] hover:bg-[#3b7ad9] transition-all duration-300 shadow-md">
          Konsultasi
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
