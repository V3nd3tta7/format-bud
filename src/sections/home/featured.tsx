import { useMemo, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, Check, Filter, RotateCcw, SlidersHorizontal } from "lucide-react"

import { Accordion, AccordionItem } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { featuredProducts, type FeaturedProduct } from "@/data/featured-products"
import { PRICES_CHECKED_AT, STORE_URL } from "@/data/site"

type Filters = {
  brands: string[]
  packaging: string[]
  price: string[]
}

const EMPTY_FILTERS: Filters = { brands: [], packaging: [], price: [] }
const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("uk-UA").format(price)} грн`

function ProductCard({
  product,
  reduceMotion,
}: {
  product: FeaturedProduct
  reduceMotion: boolean
}) {
  return (
    <motion.li
      whileHover={reduceMotion ? undefined : { y: -3 }}
      whileTap={reduceMotion ? undefined : { scale: 0.995 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-card"
    >
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden border-b border-line bg-white focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand"
        aria-label={`Переглянути товар: ${product.brand} — ${product.title}`}
      >
        <span className="absolute left-3 top-3 z-10 rounded-full bg-sand/95 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-graphite sm:left-4 sm:top-4 sm:text-[10px]">
          {product.brand}
        </span>
        <img
          src={product.image}
          alt=""
          loading="lazy"
          className="aspect-[1.08/1] w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03] sm:p-5"
        />
        <span className="absolute bottom-3 right-3 grid size-8 place-items-center rounded-full bg-brand-deep text-white opacity-0 transition-opacity group-hover:opacity-100 sm:bottom-4 sm:right-4">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </a>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-brand-deep sm:text-[10px]">
          {product.brand}
        </p>
        <h3 className="mt-1.5 line-clamp-3 min-h-[3.25rem] text-xs font-bold leading-[1.45] text-graphite sm:min-h-12 sm:text-sm">
          {product.title}
        </h3>
        <p className="mt-2 min-h-4 text-[10px] font-medium text-muted-foreground sm:text-xs">
          {product.packaging ? `Фасування · ${product.packaging}` : "Фасування · не зазначено"}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 border-t border-line/70 pt-3">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
              Ціна за одиницю
            </p>
            <p
              className={`mt-0.5 whitespace-nowrap text-base font-extrabold tabular-nums leading-6 sm:text-lg ${
                product.price == null ? "text-brand-deep" : "text-graphite"
              }`}
            >
              {product.price == null ? "Уточнити ціну" : formatPrice(product.price)}
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            size="icon"
            className="size-9 shrink-0 border-graphite/15 bg-transparent"
          >
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Переглянути товар: ${product.brand} — ${product.title}`}
            >
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </motion.li>
  )
}

function FilterOption({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-graphite transition-colors hover:bg-accent has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand">
      <span
        className={`grid size-[18px] shrink-0 place-items-center rounded border ${
          checked ? "border-brand-deep bg-brand-deep text-white" : "border-line bg-card"
        }`}
      >
        {checked && <Check className="size-3" aria-hidden="true" />}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      {label}
    </label>
  )
}

function toggleValue(values: string[], value: string) {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value]
}

function FilterGroups({
  filters,
  setFilters,
}: {
  filters: Filters
  setFilters: (next: Filters) => void
}) {
  const brands = [...new Set(featuredProducts.map((product) => product.brand))]
  const packaging = [
    ...new Set(featuredProducts.map((product) => product.packaging).filter(Boolean)),
  ] as string[]
  const hasUnknownPrice = featuredProducts.some((product) => product.price == null)

  return (
    <Accordion
      defaultExpandedValue="brands"
      className="divide-y divide-line"
    >
      <AccordionItem value="brands" title="Бренд">
        {brands.map((brand) => (
          <FilterOption
            key={brand}
            label={brand}
            checked={filters.brands.includes(brand)}
            onChange={() =>
              setFilters({ ...filters, brands: toggleValue(filters.brands, brand) })
            }
          />
        ))}
      </AccordionItem>
      <AccordionItem value="packaging" title="Фасування">
        {packaging.map((size) => (
          <FilterOption
            key={size}
            label={size}
            checked={filters.packaging.includes(size)}
            onChange={() =>
              setFilters({
                ...filters,
                packaging: toggleValue(filters.packaging, size),
              })
            }
          />
        ))}
      </AccordionItem>
      <AccordionItem value="price" title="Ціна">
        {featuredProducts.some((product) => product.price != null) && (
          <FilterOption
            label="Ціну вказано"
            checked={filters.price.includes("known")}
            onChange={() =>
              setFilters({ ...filters, price: toggleValue(filters.price, "known") })
            }
          />
        )}
        {hasUnknownPrice && (
          <FilterOption
            label="Уточнити ціну"
            checked={filters.price.includes("unknown")}
            onChange={() =>
              setFilters({ ...filters, price: toggleValue(filters.price, "unknown") })
            }
          />
        )}
      </AccordionItem>
    </Accordion>
  )
}

function MobileFilterSheet({
  filters,
  setFilters,
  filteredCount,
}: {
  filters: Filters
  setFilters: (next: Filters) => void
  filteredCount: number
}) {
  const activeCount =
    filters.brands.length + filters.packaging.length + filters.price.length

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="h-10 shrink-0 gap-2 border-graphite/20 bg-card px-3 font-extrabold"
        >
          <SlidersHorizontal className="size-4 text-brand-deep" aria-hidden="true" />
          Фільтри
          {activeCount > 0 && (
            <span className="grid size-5 place-items-center rounded-full bg-brand-deep text-[10px] text-white">
              {activeCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[min(24rem,92vw)] gap-0 bg-sand p-0">
        <SheetHeader className="border-b border-line px-5 py-5 text-left">
          <SheetTitle className="flex items-center gap-2 text-xl font-extrabold">
            <Filter className="size-5 text-brand-deep" aria-hidden="true" />
            Фільтри каталогу
          </SheetTitle>
          <SheetDescription>
            Фільтри за даними доступних товарів.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-5 py-3">
          <FilterGroups filters={filters} setFilters={setFilters} />
        </div>
        <SheetFooter className="border-t border-line bg-card p-4">
          <SheetClose asChild>
            <Button className="h-11 w-full font-extrabold">
              Показати товари ({filteredCount})
            </Button>
          </SheetClose>
          <Button
            type="button"
            variant="ghost"
            className="w-full gap-2"
            onClick={() => setFilters(EMPTY_FILTERS)}
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Очистити фільтри
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function DesktopFilterPanel({
  filters,
  setFilters,
}: {
  filters: Filters
  setFilters: (next: Filters) => void
}) {
  const activeCount =
    filters.brands.length + filters.packaging.length + filters.price.length

  return (
    <aside aria-label="Фільтри каталогу" className="hidden lg:block">
      <div className="sticky top-28 rounded-lg border border-line bg-card p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-graphite">
            Фільтри
          </h3>
          <SlidersHorizontal className="size-4 text-brand-deep" aria-hidden="true" />
        </div>
        <FilterGroups filters={filters} setFilters={setFilters} />
        {activeCount > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="mt-3 w-full gap-2 text-xs font-bold text-brand-deep"
            onClick={() => setFilters(EMPTY_FILTERS)}
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Очистити фільтри
          </Button>
        )}
      </div>
    </aside>
  )
}

export function Featured() {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS)
  const reduceMotion = useReducedMotion()
  const filteredProducts = useMemo(
    () =>
      featuredProducts.filter((product) => {
        const brandMatches =
          filters.brands.length === 0 || filters.brands.includes(product.brand)
        const packagingMatches =
          filters.packaging.length === 0 ||
          (product.packaging != null && filters.packaging.includes(product.packaging))
        const priceMatches =
          filters.price.length === 0 ||
          filters.price.some((value) =>
            value === "known" ? product.price != null : product.price == null
          )
        return brandMatches && packagingMatches && priceMatches
      }),
    [filters]
  )
  const activeFilters =
    filters.brands.length + filters.packaging.length + filters.price.length > 0

  return (
    <section
      id="featured"
      aria-labelledby="featured-title"
      className="scroll-mt-24 bg-concrete"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-deep">
              Матеріали для роботи
            </p>
            <h2
              id="featured-title"
              className="text-3xl font-extrabold tracking-[-0.045em] text-graphite sm:text-4xl"
            >
              Нове та популярне
            </h2>
          </div>
          <div className="flex items-center gap-3 lg:hidden">
            <MobileFilterSheet
              filters={filters}
              setFilters={setFilters}
              filteredCount={filteredProducts.length}
            />
            {activeFilters && (
              <Button
                type="button"
                variant="ghost"
                className="h-9 gap-1.5 px-2 text-xs font-bold text-brand-deep"
                onClick={() => setFilters(EMPTY_FILTERS)}
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Очистити фільтри
              </Button>
            )}
          </div>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-8">
          <DesktopFilterPanel filters={filters} setFilters={setFilters} />
          <div className="min-w-0">
            <div className="mb-4 flex min-h-10 items-center justify-between gap-3 border-b border-line/80 pb-3 text-xs">
              <p className="font-semibold text-muted-foreground">
                Знайдено{" "}
                <span className="font-extrabold tabular-nums text-graphite">
                  {filteredProducts.length}
                </span>{" "}
                з {featuredProducts.length} товарів
              </p>
              {activeFilters && (
                <button
                  type="button"
                  onClick={() => setFilters(EMPTY_FILTERS)}
                  className="hidden font-bold text-brand-deep underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:inline"
                >
                  Очистити фільтри
                </button>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    reduceMotion={Boolean(reduceMotion)}
                  />
                ))}
              </ul>
            ) : (
              <div className="rounded-lg border border-dashed border-line bg-card px-5 py-12 text-center sm:py-16">
                <span className="mx-auto grid size-11 place-items-center rounded-full bg-brand-tint">
                  <Filter className="size-5 text-brand-deep" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-graphite">
                  Нічого не знайдено
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                  Спробуйте змінити фільтри або перегляньте весь асортимент.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-5 gap-2 font-bold"
                  onClick={() => setFilters(EMPTY_FILTERS)}
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Очистити фільтри
                </Button>
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 text-[11px] leading-5 text-muted-foreground lg:ml-[calc(14.5rem+2rem)]">
          Ціни — з вітрини{" "}
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline underline-offset-2 hover:text-brand-deep"
          >
            format-bud.ps.me
          </a>{" "}
          станом на {PRICES_CHECKED_AT}. Вартість уточнюйте на сторінці товару
          або телефоном.
        </p>
      </div>
    </section>
  )
}
