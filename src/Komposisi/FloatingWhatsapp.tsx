import whatsapp from "../IMG/whatsapp.svg"

function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/6281234567890"
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
    >
      <img src={whatsapp} alt="WhatsApp" />
    </a>
  );
}

export default FloatingWhatsapp;
