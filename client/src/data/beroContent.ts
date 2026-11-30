export interface ArtworkItem {
  id: string;
  key: string;
  image: string;
  year: string;
  palette: string[];
  accent: string;
  aspect: number; // width / height for 3D canvas geometry
}

export interface EncounterItem {
  id: string;
  key: string;
  image: string;
  featured?: boolean;
  aspect: string;
}

export interface PaletteSwatch {
  id: string;
  hex: string;
  key: string;
}

export const BERO_INSTAGRAM_HANDLE = "beronavoz_";
export const BERO_INSTAGRAM_URL = "https://www.instagram.com/beronavoz_/";
export const BERO_EMAIL = "contato@beroarts.com";

export const ARTWORKS: ArtworkItem[] = [
  {
    id: "ipanema-sunset",
    key: "ipanema_sunset",
    image: "/images/bero/art-ipanema.jpg",
    year: "Jun. 2025",
    palette: ["#D94B2B", "#E8A838", "#6B1D1D", "#2E5496", "#145C3E"],
    accent: "#D94B2B",
    aspect: 1.49,
  },
  {
    id: "berco-do-samba",
    key: "berco_samba",
    image: "/images/bero/art-berco-samba.jpg",
    year: "2025",
    palette: ["#C83E32", "#F2A93B", "#145C3E", "#3B4A8B", "#C83E6B"],
    accent: "#E8A838",
    aspect: 1.38,
  },
  {
    id: "comissao-de-frente",
    key: "comissao_frente",
    image: "/images/bero/art-comissao-frente.jpg",
    year: "Set. 2024",
    palette: ["#145C3E", "#E8B938", "#1D4ED8", "#D94B2B", "#C83E6B"],
    accent: "#145C3E",
    aspect: 1.46,
  },
  {
    id: "inimigos-do-fim",
    key: "inimigos_fim",
    image: "/images/bero/art-inimigos-fim.jpg",
    year: "Ago. 2025",
    palette: ["#0F2C67", "#2563EB", "#93C5FD", "#E88938", "#C83E6B"],
    accent: "#2563EB",
    aspect: 1.49,
  },
  {
    id: "casinhas-cantagalo",
    key: "casinhas_cantagalo",
    image: "/images/bero/art-casinhas.jpg",
    year: "2026",
    palette: ["#7C3AED", "#D94B2B", "#0D9488", "#E8A838", "#C83E6B"],
    accent: "#C83E6B",
    aspect: 1.84,
  },
  {
    id: "roda-no-morro",
    key: "roda_morro",
    image: "/images/bero/art-roda-morro.jpg",
    year: "2025",
    palette: ["#EA580C", "#B91C1C", "#FACC15", "#4338CA", "#15803D"],
    accent: "#EA580C",
    aspect: 2.0,
  },
];

export const PALETTE_SWATCHES: PaletteSwatch[] = [
  { id: "vermilion", hex: "#D94B2B", key: "vermilion" },
  { id: "gold", hex: "#E8A838", key: "gold" },
  { id: "cobalt", hex: "#1D4ED8", key: "cobalt" },
  { id: "emerald", hex: "#145C3E", key: "emerald" },
  { id: "magenta", hex: "#C83E6B", key: "magenta" },
];

export const ENCOUNTERS: EncounterItem[] = [
  {
    id: "family",
    key: "family",
    image: "/images/bero/enc-family.jpg",
    featured: true,
    aspect: "aspect-[3/4]",
  },
  {
    id: "jonathan",
    key: "jonathan",
    image: "/images/bero/enc-jonathan.jpg",
    aspect: "aspect-[3/4]",
  },
  {
    id: "bk",
    key: "bk",
    image: "/images/bero/enc-bk.jpg",
    aspect: "aspect-[3/4]",
  },
  {
    id: "trio",
    key: "trio",
    image: "/images/bero/enc-visitors-trio.jpg",
    aspect: "aspect-[3/4]",
  },
];

export const COUNTRIES_ROW_1 = [
  "Brasil",
  "France",
  "United States",
  "Italia",
  "Portugal",
  "Deutschland",
  "United Kingdom",
  "España",
  "Argentina",
  "Japan",
  "Canada",
  "Nederland",
  "Switzerland",
  "Australia",
  "Chile",
  "Uruguay",
];

export const COUNTRIES_ROW_2 = [
  "Belgique",
  "Sweden",
  "México",
  "Colombia",
  "Norway",
  "South Africa",
  "Israel",
  "Ireland",
  "Austria",
  "Denmark",
  "New Zealand",
  "South Korea",
  "Peru",
  "Angola",
  "Poland",
  "Greece",
];
