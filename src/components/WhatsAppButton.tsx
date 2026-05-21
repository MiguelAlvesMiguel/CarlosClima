import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/351919110970"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] hover:bg-[#1ebd5a] text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 animate-pulse-soft"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
