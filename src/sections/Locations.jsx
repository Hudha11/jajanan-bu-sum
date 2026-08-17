import React from "react";
import { ArrowRight, Clock3, MapPin } from "lucide-react";

function Locations({ locations }) {
  return (
    <section className="locations section" id="lokasi">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-label">Temukan kami</span>

            <h2>
              Jajanan Bu Sum
              <br />
              <em>di sekitar Anda.</em>
            </h2>
          </div>

          <p>Stok dapat berubah setiap hari. Hubungi kami sebelum datang.</p>
        </div>

        <div className="location-grid">
          {/* Map */}
          <div className="map-placeholder">
            <div className="map-pattern"></div>

            <div className="map-pin pin-one">
              <MapPin />
            </div>

            <div className="map-pin pin-two">
              <MapPin />
            </div>

            <div className="map-pin pin-three">
              <MapPin />
            </div>

            <div className="map-label">Peta lokasi penjualan</div>
          </div>

          {/* Location List */}
          <div className="location-list">
            {locations.map((location) => (
              <div className="location-card" key={location.name}>
                <div className="location-icon">
                  <MapPin size={20} />
                </div>

                <div className="location-info">
                  <h3>{location.name}</h3>

                  <p>{location.address}</p>

                  <span>
                    <Clock3 size={14} />

                    {location.hours}
                  </span>
                </div>

                <button onClick={() => window.open(location.mapUrl, "_blank")}>
                  <ArrowRight />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Locations;
