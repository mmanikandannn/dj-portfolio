import { WhatsAppIcon } from "./icons";

const WHATSAPP_NUMBER = "910000000000"; // TODO: replace with real number incl. country code

export default function WhatsAppFloat() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hey DJ Chemboi, I'd like to know more about booking / merch."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="cursor-hover fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center bg-[#25D366] text-black shadow-[0_0_25px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform"
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
}
