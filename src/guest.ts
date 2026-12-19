import { INVITATION } from "./invitation";

/* Sinhala forms follow the name ("සංජය ඔබට"); English titles come before it. */
/* code is the short ending used in links: /sanjaya/d */
export const PREFIXES = [
  { id: "obata", code: "o", label: "ඔබට", format: (name: string) => `${name} ඔබට` },
  { id: "depalata", code: "d", label: "ඔබ දෙපළට", format: (name: string) => `${name} ඔබ දෙපළට` },
  { id: "samata", code: "s", label: "ඔබ සැමට", format: (name: string) => `${name} ඔබ සැමට` },
  { id: "mr", code: "mr", label: "Mr.", format: (name: string) => `Mr. ${name}` },
  { id: "mrs", code: "mrs", label: "Mrs.", format: (name: string) => `Mrs. ${name}` },
  { id: "miss", code: "ms", label: "Miss", format: (name: string) => `Miss ${name}` },
  { id: "couple", code: "mm", label: "Mr. & Mrs.", format: (name: string) => `Mr. & Mrs. ${name}` },
  { id: "family", code: "f", label: "Family", format: (name: string) => `${name} and Family` },
  // The greeting already says "Dear" (ආදරණීය), so this adds nothing to the name.
  { id: "dear", code: "n", label: "Dear (ආදරණීය)", format: (name: string) => name },
] as const;

export type PrefixId = (typeof PREFIXES)[number]["id"];

const cleanName = (name: string) => name.normalize("NFC").replace(/[\s~]+/g, " ").trim();

export function buildDisplayName(prefixId: PrefixId, guestName: string): string {
  const name = cleanName(guestName);
  if (!name) return "";
  return PREFIXES.find((p) => p.id === prefixId)!.format(name);
}

/* Short, readable names for links: spaces become "-", real hyphens become "~",
   Sinhala letters stay as they are, and everything else unsafe is encoded. */
const encodeName = (name: string) =>
  Array.from(name, (c) => {
    if (c === " ") return "-";
    if (c === "-") return "~";
    if (/[\u0D80-\u0DFF]/.test(c)) return c;
    return encodeURIComponent(c).replace(/[!'()*]/g, (x) => `%${x.charCodeAt(0).toString(16).toUpperCase()}`);
  })
    .join("")
    .replace(/\.$/, "%2E");

const decodeName = (part: string) => decodeURIComponent(part.replace(/-/g, " ").replace(/~/g, "-")).trim();

const RESERVED_PATHS = /^(admin|index\.html)$/i;

/* /sanjaya means "sanjaya ඔබට"; other prefixes add their code, e.g. /sanjaya/d */
export function buildLink(baseUrl: string, prefixId: PrefixId, guestName: string): string {
  const name = cleanName(guestName);
  const { code } = PREFIXES.find((p) => p.id === prefixId)!;
  const showCode = prefixId !== "obata" || RESERVED_PATHS.test(name);
  return `${baseUrl}/${encodeName(name)}${showCode ? `/${code}` : ""}`;
}

export function guestFromLocation({ pathname, search }: { pathname: string; search: string }): string {
  // Links made by the previous admin page
  const fromQuery = new URLSearchParams(search).get("to")?.trim();
  if (fromQuery) return fromQuery;

  const path = pathname.replace(/^\/+|\/+$/g, "");
  if (RESERVED_PATHS.test(path)) return "";
  const [name, code] = path.split("/");
  const prefix = PREFIXES.find((p) => p.code === code?.toLowerCase());
  try {
    return buildDisplayName(prefix?.id ?? "obata", decodeName(name));
  } catch {
    return "";
  }
}

/* The guest's name as it reads in "... ආරාධනා කරමු" */
export function inviteeForm(displayName: string): string {
  if (/ (ඔබට|ඔබ දෙපළට|ඔබ සැමට)$/.test(displayName)) return displayName;
  if (displayName.startsWith("Mr. & Mrs. ")) return `${displayName} ඔබ දෙපළට`;
  if (displayName.endsWith(" and Family")) return `${displayName} ඔබ සැමට`;
  return `${displayName} ඔබට`;
}

export const buildGreeting = (displayName: string) => `ආදරණීය ${displayName} ❤️`;

export function buildMessage(displayName: string, link: string): string {
  const { groom, bride } = INVITATION.couple;
  return `${buildGreeting(displayName)}

අපගේ ජීවිතයේ නව ගමනක් එක්ව ආරම්භ කරන මේ සුන්දරතම දිනය අප සමඟ සැමරීමට සතුටු පිරි හදවතින් ආදරයෙන් ආරාධනා කරමු.

අපගේ විවාහ ගිවිසගැනීමේ ආරාධනය සහ උත්සවයේ සියලු විස්තර පහත සබැඳියෙන් බලන්න 🌐:

${link}

ඔබගේ පැමිණීම අපට මහත් සතුටක් වන අතර, මේ සොඳුරු මොහොත ඔබ සමඟ සැමරීමට ලැබීම අපට ගෞරවයකි.

ආදරයෙන්,
❤️ ${groom} සහ ${bride}`;
}
