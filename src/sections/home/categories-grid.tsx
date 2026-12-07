import { ArrowUpRight, Blocks } from "lucide-react"

import { categories } from "@/data/categories"

/** Усі категорії з чинної вітрини: 4×2 на широкому екрані, 2 колонки на телефоні. */
export function CategoriesGrid() {
  return (
    <section
      id="catalog"
      aria-labelledby="catalog-title"
      className="scroll-mt-24 border-b border-line"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-deep">
              <Blocks className="size-4" aria-hidden="true" />
              Оберіть напрям
            </p>
            <h2
              id="catalog-title"
              className="text-3xl font-extrabold tracking-[-0.04em] text-graphite sm:text-4xl"
            >
              Каталог матеріалів
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Вісім напрямів для ремонту, будівництва та щоденних робіт.
          </p>
        </div>

        <ul
          data-category-grid
          className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4"
        >
          {categories.map((category, index) => (
            <li data-category-tile key={category.slug}>
              <a
                href={category.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex min-h-24 h-full flex-col justify-between overflow-hidden rounded-lg border border-line bg-card p-3 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_30px_-20px_rgba(32,33,31,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:min-h-28 sm:p-4"
              >
                <span className="flex w-full items-start justify-between">
                  <span className="grid size-9 place-items-center rounded-lg bg-brand-tint transition-colors group-hover:bg-brand-deep sm:size-10">
                    <category.icon
                      className="size-[1.125rem] text-brand-deep transition-colors group-hover:text-white sm:size-5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[10px] font-extrabold tracking-widest text-muted-foreground/70">
                    0{index + 1}
                  </span>
                </span>
                <span className="mt-3 flex items-end justify-between gap-1.5 text-xs font-extrabold leading-snug text-graphite sm:text-sm">
                  <span>{category.title}</span>
                  <ArrowUpRight
                    className="mb-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
