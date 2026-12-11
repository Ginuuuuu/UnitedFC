/**
 * Approved supporting colors explicitly authorized for non-exempt pages
 * alongside the core United Thamizhagam FC palette (#FBF7F6, #F3EBE7, #E8DAD2,
 * #221E1E, #66142A, #CCAE9B):
 *
 * - Dark Burgundy : #350008 (Deep backgrounds)
 * - Wine Red      : #7A1725 (Hover states & bold interactive accents)
 * - Muted Rose    : #A64B50 (Highlights)
 * - Champagne     : #E8D6C5 (Soft accents)
 * - Antique Gold  : #D6B58C (Premium details)
 * - Stone Grey    : #DED9D3 (Soft neutral tiles / surfaces)
 * - Warm Grey     : #77716D (Secondary text)
 * - Near Black    : #111113 (Dark sections)
 *
 * Strictly zero colors outside this approved set are permitted.
 */
export const EDITORIAL_THEMES = {
  wineRed: {
    name: "wineRed",
    solidBg: "bg-[#7A1725] text-[#FBF7F6]",
    solidBgHover: "hover:bg-[#7A1725] hover:text-[#FBF7F6]",
    deepBg: "bg-[#350008] text-[#FBF7F6]",
    softBg: "bg-[#E8D6C5]",
    softBgHover: "hover:bg-[#DED9D3]",
    mediumBg: "bg-[#D6B58C]",
    accentText: "text-[#7A1725]",
    deepText: "text-[#350008]",
    lightAccentOnDark: "text-[#D6B58C]",
    badge: "bg-[#7A1725] text-[#FBF7F6]",
    softBadge: "bg-[#DED9D3] text-[#350008]",
    barFill: "bg-[#7A1725]/22",
    hexSolid: "#7A1725",
  },
  darkBurgundy: {
    name: "darkBurgundy",
    solidBg: "bg-[#350008] text-[#FBF7F6]",
    solidBgHover: "hover:bg-[#7A1725] hover:text-[#FBF7F6]",
    deepBg: "bg-[#350008] text-[#FBF7F6]",
    softBg: "bg-[#DED9D3]",
    softBgHover: "hover:bg-[#E8D6C5]",
    mediumBg: "bg-[#E8D6C5]",
    accentText: "text-[#350008]",
    deepText: "text-[#111113]",
    lightAccentOnDark: "text-[#D6B58C]",
    badge: "bg-[#350008] text-[#FBF7F6]",
    softBadge: "bg-[#E8D6C5] text-[#350008]",
    barFill: "bg-[#350008]/20",
    hexSolid: "#350008",
  },
  mutedRose: {
    name: "mutedRose",
    solidBg: "bg-[#A64B50] text-[#FBF7F6]",
    solidBgHover: "hover:bg-[#7A1725] hover:text-[#FBF7F6]",
    deepBg: "bg-[#350008] text-[#FBF7F6]",
    softBg: "bg-[#E8D6C5]",
    softBgHover: "hover:bg-[#D6B58C]/65",
    mediumBg: "bg-[#D6B58C]",
    accentText: "text-[#A64B50]",
    deepText: "text-[#350008]",
    lightAccentOnDark: "text-[#E8D6C5]",
    badge: "bg-[#A64B50] text-[#FBF7F6]",
    softBadge: "bg-[#E8D6C5] text-[#7A1725]",
    barFill: "bg-[#A64B50]/25",
    hexSolid: "#A64B50",
  },
  antiqueGold: {
    name: "antiqueGold",
    solidBg: "bg-[#D6B58C] text-[#111113]",
    solidBgHover: "hover:bg-[#7A1725] hover:text-[#FBF7F6]",
    deepBg: "bg-[#111113] text-[#FBF7F6]",
    softBg: "bg-[#E8D6C5]",
    softBgHover: "hover:bg-[#D6B58C]/75",
    mediumBg: "bg-[#D6B58C]",
    accentText: "text-[#7A1725]",
    deepText: "text-[#111113]",
    lightAccentOnDark: "text-[#D6B58C]",
    badge: "bg-[#D6B58C] text-[#111113]",
    softBadge: "bg-[#E8D6C5] text-[#111113]",
    barFill: "bg-[#D6B58C]/50",
    hexSolid: "#D6B58C",
  },
  stoneGrey: {
    name: "stoneGrey",
    solidBg: "bg-[#111113] text-[#FBF7F6]",
    solidBgHover: "hover:bg-[#7A1725] hover:text-[#FBF7F6]",
    deepBg: "bg-[#111113] text-[#FBF7F6]",
    softBg: "bg-[#DED9D3]",
    softBgHover: "hover:bg-[#E8D6C5]",
    mediumBg: "bg-[#E8D6C5]",
    accentText: "text-[#350008]",
    deepText: "text-[#111113]",
    lightAccentOnDark: "text-[#E8D6C5]",
    badge: "bg-[#111113] text-[#FBF7F6]",
    softBadge: "bg-[#DED9D3] text-[#111113]",
    barFill: "bg-[#77716D]/25",
    hexSolid: "#77716D",
  },
  nearBlack: {
    name: "nearBlack",
    solidBg: "bg-[#111113] text-[#FBF7F6]",
    solidBgHover: "hover:bg-[#350008] hover:text-[#FBF7F6]",
    deepBg: "bg-[#111113] text-[#FBF7F6]",
    softBg: "bg-[#DED9D3]",
    softBgHover: "hover:bg-[#D6B58C]/55",
    mediumBg: "bg-[#D6B58C]",
    accentText: "text-[#7A1725]",
    deepText: "text-[#111113]",
    lightAccentOnDark: "text-[#D6B58C]",
    badge: "bg-[#350008] text-[#D6B58C]",
    softBadge: "bg-[#E8D6C5] text-[#111113]",
    barFill: "bg-[#111113]/15",
    hexSolid: "#111113",
  },
};

export const EDITORIAL_THEME_SEQUENCE = [
  EDITORIAL_THEMES.wineRed,
  EDITORIAL_THEMES.darkBurgundy,
  EDITORIAL_THEMES.mutedRose,
  EDITORIAL_THEMES.antiqueGold,
  EDITORIAL_THEMES.stoneGrey,
  EDITORIAL_THEMES.nearBlack,
];

export function getEditorialTheme(index) {
  return EDITORIAL_THEME_SEQUENCE[index % EDITORIAL_THEME_SEQUENCE.length];
}
