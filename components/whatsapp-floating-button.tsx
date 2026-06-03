import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/utils";

export function WhatsAppFloatingButton({ number }: { number: string }) {
  return (
    <a
      aria-label="Message FS93 on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-2xl transition hover:scale-105"
      href={whatsappUrl(number, "Hello FS93, I need help.")}
    >
      <MessageCircle size={24} />
    </a>
  );
}
