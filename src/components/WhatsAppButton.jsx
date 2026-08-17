import React from "react";
import { MessageCircle } from "lucide-react";

function WhatsAppButton({ floating = false, onClick }) {
  if (floating) {
    return (
      <button
        className="floating-wa"
        onClick={onClick}
        aria-label="Hubungi Jajanan Bu Sum melalui WhatsApp"
      >
        <MessageCircle />
      </button>
    );
  }

  return (
    <button className="btn btn-dark" onClick={onClick}>
      <MessageCircle size={19} />
      Chat WhatsApp
    </button>
  );
}

export default WhatsAppButton;
