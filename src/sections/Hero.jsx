import React from "react";
import { ArrowRight, Heart, MapPin, Sparkles } from "lucide-react";

function Hero({ onNavigate }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        {/* Left */}
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={15} />
            Dibuat segar setiap hari
          </div>

          <h1>
            Jajanan pasar,
            <br />
            <em>rasa rumahan.</em>
          </h1>

          <p>
            Jajanan tradisional buatan Bu Sum yang sederhana, hangat, dan dibuat
            dengan resep rumahan untuk menemani hari Anda.
          </p>

          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => onNavigate("produk")}
            >
              Lihat Jajanan
              <ArrowRight size={18} />
            </button>

            <button
              className="btn btn-light"
              onClick={() => onNavigate("lokasi")}
            >
              <MapPin size={17} />
              Cari Lokasi
            </button>
          </div>

          <div className="hero-note">
            <Heart size={17} fill="currentColor" />
            Dibuat dengan perhatian, disajikan dengan hati.
          </div>
        </div>

        {/* Right */}
        <div className="hero-visual">
          <div className="hero-photo">
            <div className="photo-placeholder">
              <img
                src="https://res.cloudinary.com/hudha/image/upload/v1787727700/logo-jajanan-busum.png"
                alt="Jajanan Bu Sum"
                className="hero-product-image"
              />
            </div>
          </div>

          <div className="floating-card">
            <span className="mini-icon">♡</span>

            <div>
              <strong>Resep rumahan</strong>

              <small>Rasa yang familiar sejak dulu</small>
            </div>
          </div>

          <div className="circle-text">TRADISIONAL • RUMAHAN • FRESH •</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
