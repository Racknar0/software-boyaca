import Image from "next/image";
import { whatsappUrl } from "@/app/site-metadata";
import "./WhatsAppFloat.scss";

export default function WhatsAppFloat() {
  return (
    <a
      className="sb-whatsapp-float"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <Image src="/assets/whatsapp-mark.png" width={30} height={30} alt="" unoptimized />
    </a>
  );
}
