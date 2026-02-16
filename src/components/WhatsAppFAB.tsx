import Image from "next/image";

export default function WhatsAppFAB() {
  return (
    <a
      href="https://wa.me/6580357523"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 bg-green-500 hover:bg-green-600
        w-14 h-14 rounded-full shadow-lg flex items-center justify-center
        hover:scale-110 transition-all duration-300"
    >
      <Image src="/icons/whatsapp-white.svg" alt="" width={28} height={28} />
    </a>
  );
}
