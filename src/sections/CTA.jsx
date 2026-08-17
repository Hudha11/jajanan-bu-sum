import React from "react";
import WhatsAppButton from "../components/WhatsAppButton";

function CTA({ onWhatsapp }) {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <span className="section-label">Mau pesan?</span>

          <h2>
            Jajanan hari ini mau
            <br />
            <em>yang mana?</em>
          </h2>

          <p>Hubungi Bu Sum untuk cek menu dan ketersediaan hari ini.</p>
        </div>

        <WhatsAppButton onClick={onWhatsapp} />
      </div>
    </section>
  );
}

export default CTA;
