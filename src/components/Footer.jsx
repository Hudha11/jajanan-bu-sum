import React from "react";
import { Phone } from "lucide-react";

function Footer({ onWhatsapp }) {
  return (
    <footer>
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">
            <span className="brand-mark">BS</span>

            <strong>Jajanan Bu Sum</strong>
          </div>

          <p>Jajanan pasar rumahan dengan rasa yang familiar.</p>
        </div>

        <div className="footer-right">
          <span>© 2026 Jajanan Bu Sum</span>

          <button onClick={onWhatsapp}>
            <Phone size={15} />
            WhatsApp
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
