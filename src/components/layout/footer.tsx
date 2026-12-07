import { ArrowUpRight, MapPin, Phone, Truck } from "lucide-react"

import { CITY, PHONE_DISPLAY, PHONE_TEL, STORE_URL } from "@/data/site"

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-graphite text-sand">
      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 size-[30rem] rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -right-16 -top-16 -z-10 size-[20rem] rounded-full border border-white/[0.06]" />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
        <div>
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            aria-label="ФОРМАТ БУД — на початок сторінки"
          >
            <span className="grid size-9 place-items-center rounded bg-brand-deep text-lg font-black text-white">
              Ф
            </span>
            <span className="text-sm font-extrabold tracking-[0.12em]">
              ФОРМАТ БУД
            </span>
          </a>
          <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand">
            Будівельний магазин · Рівне
          </p>
          <h2 className="mt-2 max-w-xl text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl">
            Матеріали для вашого наступного кроку
          </h2>
        </div>

        <div className="w-full max-w-md border-t border-white/15 pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10">
              <Truck className="size-4 text-brand" aria-hidden="true" />
            </span>
            <div>
              <p className="font-accent text-2xl italic leading-none text-brand">
                Доставка по Рівному
              </p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                На чинній вітрині вказано: протягом години.
              </p>
            </div>
          </div>

          <a
            href={PHONE_TEL}
            className="mt-6 flex items-center gap-3 text-xl font-extrabold tracking-tight transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:text-2xl"
          >
            <Phone className="size-5 text-brand" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-semibold text-white/70">
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-brand" aria-hidden="true" />
              {CITY}
            </p>
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              Чинний магазин
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-[10px] text-white/45 sm:px-6 sm:text-xs md:flex-row md:items-center md:justify-between">
          <p>ФОРМАТ БУД · {CITY}</p>
          <p>Інформацію про наявність та умови уточнюйте телефоном.</p>
        </div>
      </div>
    </footer>
  )
}
