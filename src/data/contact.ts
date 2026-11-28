// Contact details shown on the contact page and in the footer.

export const EMAIL = "mabe.product@gmail.com";
export const INSTAGRAM = { handle: "@mabeproduction", url: "https://instagram.com/mabeproduction" };

export interface Channel {
  label: "Zalo" | "Telegram" | "WhatsApp";
  /** Button style class. */
  cls: "zalo" | "tg" | "wa";
  url: string;
}

export interface Person {
  name: string;
  phone: string;
  channels: Channel[];
}

export const PEOPLE: Person[] = [
  {
    name: "Hoa",
    phone: "0389 716 296",
    channels: [{ label: "Zalo", cls: "zalo", url: "https://zalo.me/0389716296" }],
  },
];

/** Floating Zalo button target. */
export const MAIN_ZALO = PEOPLE[0].channels[0].url;

/** Facebook page. Shown in the contact block once filled in, e.g. { name: "MABE Production", url: "https://facebook.com/..." }. */
export const FACEBOOK: { name: string; url: string } | null = null;
