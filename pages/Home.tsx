// pages/Home.tsx
import React from "react";
import Hero from "../components/ui/Hero"; // Nanti kita buat ini
import Navbar from "../components/ui/Navbar";
import BlankSection from "../components/ui/BlankSection";

const Home = () => {
  // Wrapper ini memastikan konten tidak melebar ke ujung layar
  const pageWrapper: React.CSSProperties = {
    maxWidth: "1200px", // Lebar maksimal konten Anda
    margin: "0 auto", // Agar selalu di tengah
    padding: "0 20px", // Memberi jarak aman di kiri-kanan HP
  };

  return (
    <div className="home-container">
      <Navbar />
      <Hero />
      <BlankSection />
    </div>
  );
};

export default Home;
