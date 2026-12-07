import Image from "next/image";
import { siteLogo } from "@/app/site-metadata";
import "./SiteBrand.scss";

export default function SiteBrand({ current = false }) {
  return (
    <a className="sb-brand" href="/" aria-current={current ? "page" : undefined}>
      <Image className="sb-brand_mark" src={siteLogo} width={46} height={46} alt="" />
      <span>Software <strong>Boyacá</strong></span>
    </a>
  );
}
