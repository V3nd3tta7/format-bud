import { useRef, useState } from "react"
import { ArrowDown, Menu, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  SearchCommand,
  SearchField,
  useSearchDialog,
} from "@/features/catalog/search-command"
import { categories } from "@/data/categories"
import { PHONE_DISPLAY, PHONE_TEL } from "@/data/site"

function Logo() {
  return (
    <a
      href="#top"
      className="flex shrink-0 items-center gap-2.5"
      aria-label="ФОРМАТ БУД — на початок сторінки"
    >
      <span className="grid size-10 place-items-center rounded-md bg-brand-deep text-xl font-black text-white">
        Ф
      </span>
      <span>
        <span className="block text-base font-extrabold leading-none tracking-[0.07em] text-graphite sm:text-lg">
          ФОРМАТ БУД
        </span>
        <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground sm:block">
          Будівельний магазин · Рівне
        </span>
      </span>
    </a>
  )
}

export function Header() {
  const { open, setOpen } = useSearchDialog()
  const [menuOpen, setMenuOpen] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const handleSearchOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus())
    }
  }

  return (
    <header className="sticky top-0 z-40 border-t-[3px] border-t-brand border-b border-line bg-sand/95 shadow-[0_3px_18px_-16px_rgba(32,33,31,0.6)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:gap-6 lg:py-4">
        <Logo />

        <nav className="ml-auto hidden shrink-0 items-center lg:flex" aria-label="Основна навігація">
          <Button variant="ghost" asChild className="font-bold">
            <a href="#catalog">
              Каталог
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </Button>
        </nav>

        <div className="order-3 w-full lg:order-none lg:ml-auto lg:max-w-[29rem]">
          <SearchField
            onOpen={() => setOpen(true)}
            className="w-full"
            placeholder="Знайти матеріали, бренд або категорію"
            inputRef={searchInputRef}
          />
        </div>

        <a
          href={PHONE_TEL}
          className="hidden shrink-0 items-center gap-2.5 rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-bold text-graphite transition-colors hover:border-brand hover:text-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:flex"
        >
          <span className="grid size-8 place-items-center rounded-full bg-brand-tint">
            <Phone className="size-4 text-brand-deep" aria-hidden="true" />
          </span>
          {PHONE_DISPLAY}
        </a>

        <div className="ml-auto flex items-center gap-1 lg:hidden">
          <a
            href={PHONE_TEL}
            className="grid size-10 place-items-center rounded-md text-brand-deep transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            aria-label={`Зателефонувати: ${PHONE_DISPLAY}`}
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Відкрити меню">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(22rem,88vw)] bg-sand p-0">
              <SheetHeader className="border-b border-line px-5 py-5 text-left">
                <SheetTitle className="text-xl font-extrabold tracking-wide">
                  ФОРМАТ БУД
                </SheetTitle>
                <SheetDescription>Будматеріали у Рівному</SheetDescription>
              </SheetHeader>
              <nav
                aria-label="Мобільна навігація"
                className="flex flex-col gap-1 overflow-y-auto px-4 pb-6 pt-3"
              >
                <SheetClose asChild>
                  <a
                    href="#catalog"
                    className="rounded-md px-3 py-3 text-base font-bold text-graphite transition-colors hover:bg-accent"
                  >
                    Каталог
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href="#featured"
                    className="rounded-md px-3 py-3 text-base font-bold text-graphite transition-colors hover:bg-accent"
                  >
                    Нове та популярне
                  </a>
                </SheetClose>

                <p className="mb-1 mt-4 px-3 text-[11px] font-extrabold uppercase tracking-[0.12em] text-muted-foreground">
                  Категорії магазину
                </p>
                {categories.map((category) => (
                  <SheetClose key={category.slug} asChild>
                    <a
                      href={category.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-graphite transition-colors hover:bg-accent"
                    >
                      <category.icon className="size-4 text-brand" aria-hidden="true" />
                      {category.title}
                    </a>
                  </SheetClose>
                ))}

                <a
                  href={PHONE_TEL}
                  className="mt-4 flex items-center gap-3 rounded-md bg-brand-deep px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {PHONE_DISPLAY}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <SearchCommand open={open} onOpenChange={handleSearchOpenChange} />
    </header>
  )
}
