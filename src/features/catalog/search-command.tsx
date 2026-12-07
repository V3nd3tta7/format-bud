import { useEffect, useState } from "react"
import { ArrowUpRight, Package, Search, Tags } from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { Input } from "@/components/ui/input"
import { categories } from "@/data/categories"
import { featuredProducts } from "@/data/featured-products"

function openStoreLink(href: string) {
  window.open(href, "_blank", "noopener,noreferrer")
}

/**
 * Пошук по чотирьох товарах блоку «Нове та популярне» та восьми категоріях.
 * Відкривається з поля в шапці, з мобільного меню або за ⌘K / Ctrl+K.
 */
export function SearchCommand({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open, onOpenChange])

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Пошук матеріалів"
      description="Пошук по товарах та категоріях магазину"
    >
      <CommandInput placeholder="Знайти матеріали…" />
      <CommandList label="Результати пошуку">
        <CommandEmpty>Нічого не знайдено</CommandEmpty>
        <CommandGroup heading="Товари">
          {featuredProducts.map((product) => (
            <CommandItem
              key={product.id}
              value={`${product.brand} ${product.title} ${product.packaging ?? ""}`}
              onSelect={() => {
                onOpenChange(false)
                openStoreLink(product.url)
              }}
              className="min-w-0"
            >
              <Package className="text-brand" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate">
                <span className="mr-2 font-bold">{product.brand}</span>
                <span>{product.title}</span>
                {product.packaging ? `, ${product.packaging}` : ""}
              </span>
              {product.price == null ? (
                <CommandShortcut>Уточнити ціну</CommandShortcut>
              ) : (
                <CommandShortcut>
                  {new Intl.NumberFormat("uk-UA").format(product.price)} грн
                </CommandShortcut>
              )}
              <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Категорії">
          {categories.map((category) => (
            <CommandItem
              key={category.slug}
              value={`${category.title} ${category.slug}`}
              onSelect={() => {
                onOpenChange(false)
                openStoreLink(category.href)
              }}
            >
              <Tags className="text-brand" aria-hidden="true" />
              <span>{category.title}</span>
              <ArrowUpRight className="ml-auto size-4" aria-hidden="true" />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}

/** Поле пошуку в шапці: звичайний input, який відкриває діалог пошуку. */
export function SearchField({
  onOpen,
  className,
  placeholder = "Знайти матеріали",
  inputRef,
}: {
  onOpen: () => void
  className?: string
  placeholder?: string
  inputRef?: React.Ref<HTMLInputElement>
}) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        ref={inputRef}
        type="search"
        readOnly
        value=""
        placeholder={placeholder}
        aria-label="Знайти матеріали"
        aria-haspopup="dialog"
        className="cursor-pointer bg-card pl-9"
        onClick={onOpen}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            onOpen()
          }
        }}
      />
      <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border bg-muted px-1.5 font-sans text-[10px] text-muted-foreground xl:inline-block">
        Ctrl/⌘ K
      </kbd>
    </div>
  )
}

export function useSearchDialog() {
  const [open, setOpen] = useState(false)
  return { open, setOpen }
}
