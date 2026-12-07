import { STORE_URL } from "./site"

export type FeaturedProduct = {
  id: string
  brand: string
  title: string
  /** Фасування показуємо лише там, де воно підтверджене назвою на вітрині. */
  packaging?: string
  /** Ціна у грн. Відсутня ціна означає, що її потрібно уточнити у продавця. */
  price?: number
  image: string
  /** Посилання на реальну картку товару. */
  url: string
}

/** Чотири реальні позиції з блоку «Нове та популярне» вітрини. */
export const featuredProducts: FeaturedProduct[] = [
  {
    id: "vipcem-cem-ii",
    brand: "VIPCEM",
    title: "Цемент VIPCEM CEM II/A-S 42,5 R (ПЦ ІІ/А-Ш-500)",
    packaging: "25 кг",
    price: 217,
    image:
      "https://img.ps.me/cdn-cgi/image/width=390,format=webp/https://img.ps.me/30933/2b04f314-6497-4ed1-bc03-2e150e0dd64d_image.webp",
    url: `${STORE_URL}/product/204`,
  },
  {
    id: "kreisel-105",
    brand: "Kreisel",
    title: "Клей для плитки Kreisel 105 Gres Multi",
    packaging: "25 кг",
    price: 607,
    image:
      "https://img.ps.me/cdn-cgi/image/width=390,format=webp/https://img.ps.me/30933/30b1ed37-e433-4352-a1e8-f92f86ac5ae7_image.webp",
    url: `${STORE_URL}/product/11`,
  },
  {
    id: "sniezka-eko",
    brand: "Śnieżka",
    title: "Фарба інтер’єрна Śnieżka EKO, сніжно-біла матова",
    price: 158,
    image:
      "https://img.ps.me/cdn-cgi/image/width=390,format=webp/https://img.ps.me/30933/3c3fb300-3e2b-4a76-8ca9-23b83ed6699f_image.webp",
    url: `${STORE_URL}/product/136`,
  },
  {
    id: "sikaprimer-konzentrat",
    brand: "Sika",
    title: "Ґрунтовка універсальна SikaPrimer-Konzentrat",
    packaging: "1 л",
    price: 504,
    image:
      "https://img.ps.me/cdn-cgi/image/width=390,format=webp/https://img.ps.me/30933/e7e26e8f-f857-48bf-abbd-0e2be372aea9_image.webp",
    url: `${STORE_URL}/product/130`,
  },
]
