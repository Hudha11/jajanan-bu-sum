import React from "react";

function Process({ process }) {
  return (
    <section className="process section" id="proses">
      <div className="container">
        <div className="center-head">
          <span className="section-label">Dibuat dengan cara sederhana</span>

          <h2>
            Dari bahan pilihan hingga
            <br />
            <em>siap dinikmati.</em>
          </h2>
        </div>

        <div className="process-grid">
          {process.map(([number, title, text]) => (
            <div className="process-item" key={number}>
              <span className="process-number">{number}</span>

              <div>
                <h3>{title}</h3>

                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;
