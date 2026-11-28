import type { ReactNode } from "react";
import { EMAIL, FACEBOOK, INSTAGRAM, PEOPLE } from "@/data/contact";
import { FacebookIcon, InstagramIcon, MailIcon, ZaloIcon } from "./icons";

interface Channel {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
}

/** Every way to reach MABE, one row each with an icon: Zalo per person, Instagram, Facebook page (when set), email. */
export function ContactChannels() {
  const channels: Channel[] = [
    ...PEOPLE.map((p) => ({ icon: <ZaloIcon />, label: `Zalo · ${p.name}`, value: p.phone, href: p.channels[0].url })),
    { icon: <InstagramIcon />, label: "Instagram", value: INSTAGRAM.handle, href: INSTAGRAM.url },
    ...(FACEBOOK ? [{ icon: <FacebookIcon />, label: "Facebook", value: FACEBOOK.name, href: FACEBOOK.url }] : []),
    { icon: <MailIcon />, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  ];
  return (
    <ul className="channels">
      {channels.map((c) => (
        <li key={c.href}>
          <a href={c.href} target={c.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener">
            <span className="ch-icon">{c.icon}</span>
            <span className="ch-label">{c.label}</span>
            <span className="ch-value">{c.value}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
