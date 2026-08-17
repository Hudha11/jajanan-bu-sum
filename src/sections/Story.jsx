import React from "react";
function Story() {
  return (
    <section className="story section">
      <div className="container story-grid">
        <div className="story-image">
          <div className="photo-placeholder">
            <span>👩‍🍳</span>

            <p>Foto Bu Sum / proses produksi</p>

            <small>Ganti dengan foto asli agar website lebih personal</small>
          </div>
        </div>

        <div className="story-copy">
          <span className="section-label">Cerita kami</span>

          <h2>
            Yang sederhana justru sering
            <br />
            <em>dirindukan.</em>
          </h2>

          <p>
            Jajanan pasar bukan hanya soal rasa. Ada kenangan, kebiasaan, dan
            cerita keluarga di dalamnya. Bu Sum ingin menjaga rasa sederhana itu
            tetap hadir di tengah kesibukan sehari-hari.
          </p>

          <p>
            Karena itu, setiap jajanan dibuat dalam jumlah yang terukur agar
            pelanggan bisa menikmatinya dalam keadaan segar.
          </p>

          <div className="signature">Bu Sum ♡</div>
        </div>
      </div>
    </section>
  );
}

export default Story;
