import React from "react";
import { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

import Hero from "../sections/Hero";
import About from "../sections/About";
import Products from "../sections/Products";
import Story from "../sections/Story";
import Process from "../sections/Process";
import Locations from "../sections/Locations";
import CTA from "../sections/CTA";

import { products } from "../data/products";
import { process } from "../data/process";
import { locations } from "../data/locations";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  // =========================
  // Navigation
  // =========================

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  // =========================
  // WhatsApp
  // =========================

  const whatsapp = () => {
    // GANTI NOMOR INI
    const phone = "+6282158092744";

    const text = encodeURIComponent(
      "Halo Bu Sum, saya ingin bertanya tentang jajanan yang tersedia hari ini.",
    );

    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  return (
    <>
      <Navbar
        isOpen={menuOpen}
        onToggle={() => setMenuOpen((value) => !value)}
        onNavigate={scrollTo}
        onWhatsapp={whatsapp}
      />

      <main>
        <Hero onNavigate={scrollTo} />

        <About />

        <Products products={products} onWhatsapp={whatsapp} />

        <Story />

        <Process process={process} />

        <Locations locations={locations} />

        <CTA onWhatsapp={whatsapp} />
      </main>

      <Footer onWhatsapp={whatsapp} />

      <WhatsAppButton floating onClick={whatsapp} />
    </>
  );
}

export default Home;
