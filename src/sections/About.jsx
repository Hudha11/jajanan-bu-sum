import React from "react";

function About() {
  return (
    <section className="intro section" id="tentang">
      <div className="container intro-grid">
        <div>
          <span className="section-label">Tentang Bu Sum</span>

          <h2>
            Berawal dari dapur,
            <br />
            <em>dibagikan ke banyak orang.</em>
          </h2>
        </div>

        <div className="intro-text">
          <p>
            Jajanan Bu Sum adalah usaha rumahan yang menghadirkan jajanan pasar
            seperti Pais Singkong, Iwel-Iwel, dan Singkong Pelangi.
          </p>

          <p>
            Setiap jajanan dibuat dengan cara sederhana dan resep rumahan. Kini
            jajanan Bu Sum dapat ditemukan di beberapa titik penjualan.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
