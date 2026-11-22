import { logoSrc } from "@/data/images";

const PARTNERS = [
  ["clientlogo3", "Em Tấm"],
  ["clientlogo2-web", "Vietpacking Plus"],
  ["clientlogo1", "Street Soul Sneakers"],
];

/* eslint-disable @next/next/no-img-element -- pre-compressed WebP, static export */
export function PartnerLogos() {
  return (
    <div className="partners">
      {PARTNERS.map(([file, name]) => (
        <figure className="partner" key={file}>
          <div className="logo-tile">
            <img src={logoSrc(file)} alt={name} loading="lazy" />
          </div>
        </figure>
      ))}
    </div>
  );
}
