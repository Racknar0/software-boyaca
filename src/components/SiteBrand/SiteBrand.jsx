import Image from "next/image";
import { siteName } from "@/app/site-metadata";
import horizontalLogo from "../../../public/assets/software-boyaca-horizontal.png";
import "./SiteBrand.scss";

export default function SiteBrand({ current = false }) {
  return (
    <a className="sb-brand" href="/" aria-current={current ? "page" : undefined}>
      <Image className="sb-brand_image" src={horizontalLogo} alt={siteName} unoptimized />
    </a>
  );
}
