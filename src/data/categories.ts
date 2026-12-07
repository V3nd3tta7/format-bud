import {
  Bolt,
  FlaskConical,
  Hammer,
  Layers,
  PaintRoller,
  Package,
  Snowflake,
  Zap,
  type LucideIcon,
} from "lucide-react"

import { STORE_URL } from "./site"

export type Category = {
  slug: string
  title: string
  /** Посилання на відповідний розділ чинної вітрини. */
  href: string
  icon: LucideIcon
}

/** Вісім категорій із вітрини format-bud.ps.me (слаги звірені з чинним магазином). */
export const categories: Category[] = [
  {
    slug: "budivelni-sumisi",
    title: "Будівельні суміші",
    href: `${STORE_URL}/category/budivelni-sumisi`,
    icon: Package,
  },
  {
    slug: "lakofarbovi-materiali",
    title: "Лакофарбові матеріали",
    href: `${STORE_URL}/category/lakofarbovi-materiali`,
    icon: PaintRoller,
  },
  {
    slug: "klei-ta-budivelna-ximiya",
    title: "Клей та будівельна хімія",
    href: `${STORE_URL}/category/klei-ta-budivelna-ximiya`,
    icon: FlaskConical,
  },
  {
    slug: "instrument-i-vitratni-materiali",
    title: "Інструмент і розхідники",
    href: `${STORE_URL}/category/instrument-i-vitratni-materiali`,
    icon: Hammer,
  },
  {
    slug: "gidroizolyaciya",
    title: "Утеплення та ізоляція",
    href: `${STORE_URL}/category/gidroizolyaciya`,
    icon: Snowflake,
  },
  {
    slug: "gipsokartonni-sistemi",
    title: "Гіпсокартонні системи",
    href: `${STORE_URL}/category/gipsokartonni-sistemi`,
    icon: Layers,
  },
  {
    slug: "elektrika",
    title: "Електрика та сантехніка",
    href: `${STORE_URL}/category/elektrika`,
    icon: Zap,
  },
  {
    slug: "elementi-kriplennya",
    title: "Елементи кріплення",
    href: `${STORE_URL}/category/elementi-kriplennya`,
    icon: Bolt,
  },
]
