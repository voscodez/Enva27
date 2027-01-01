export interface FestEvent {
  id: number;
  eventName: string;
  location: string;
  description: string;
  shortdescription?: string;
  image_url?: string;
  details: string;
  min: string | number;
  max: string | number;
  registrationLink?: string;
}

export function cleanLocation(raw: string): string {
  return raw.replace(/📍\s*/g, "").trim();
}

export function formatTeamSize(
  min: string | number,
  max: string | number
): string {
  const minStr = String(min ?? "").trim();
  const maxStr = String(max ?? "").trim();

  if ((!minStr || minStr === "-") && (!maxStr || maxStr === "-")) {
    return "See event details";
  }
  if (minStr === maxStr) return minStr;
  if (!maxStr || maxStr === "-") return minStr;
  if (!minStr || minStr === "-") return maxStr;
  if (maxStr.toLowerCase() === "per team" || maxStr.startsWith("(")) {
    return `${minStr} ${maxStr}`;
  }
  return `${minStr} – ${maxStr}`;
}

export function getShortExcerpt(event: FestEvent): string {
  if (event.shortdescription?.trim()) return event.shortdescription.trim();
  return event.description.trim();
}
