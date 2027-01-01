const ENVA27_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600;1,700&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Playfair+Display:ital,wght@0,600;0,700;0,800;0,900;1,600;1,700&display=swap";

/**
 * Ensures the ENVA '27 typography stylesheet is mounted once across all routes,
 * reusing the exact link ID checked by the locked About section so fonts are
 * never requested twice.
 */
export function ensureEnvaFonts(): void {
  if (typeof document === "undefined") return;
  const linkId = "enva27-about-fonts";
  if (document.getElementById(linkId)) return;

  const link = document.createElement("link");
  link.id = linkId;
  link.rel = "stylesheet";
  link.href = ENVA27_FONTS_HREF;
  document.head.appendChild(link);
}
