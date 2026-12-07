import { useEffect, useState } from "react"
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Phone,
  Truck,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { PHONE_DISPLAY, PHONE_TEL } from "@/data/site"

export function Hero() {
  const [copyStatus, setCopyStatus] = useState("")

  useEffect(() => {
    if (!copyStatus) return
    const timeoutId = window.setTimeout(() => setCopyStatus(""), 3000)
    return () => window.clearTimeout(timeoutId)
  }, [copyStatus])

  const copyPhoneNumber = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY)
      setCopyStatus("Номер скопійовано")
    } catch (error) {
      console.error("Не вдалося скопіювати номер телефону", error)
      setCopyStatus("Не вдалося скопіювати номер")
    }
  }

  return (
    <section
      data-home-hero
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_10%_4%,rgba(239,86,26,0.09),transparent_35%),linear-gradient(115deg,#f4f1eb_0%,#f0ece4_100%)]"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 size-[28rem] rounded-full border border-line/70" />
      <div className="pointer-events-none absolute -right-16 -top-16 -z-10 size-[20rem] rounded-full border border-line/50" />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-11 md:grid-cols-[0.84fr_1.16fr] md:gap-10 md:py-14 lg:gap-16 lg:py-16">
        <div className="relative z-10 flex flex-col items-start">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card/80 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
            <span className="size-2 rounded-full bg-brand" />
            Будівельний магазин · Рівне
          </span>

          <p
            data-hero-reveal
            className="mb-1 font-accent text-[2rem] italic leading-none text-brand sm:text-4xl"
          >
            Ми довеземо
          </p>
          <h1
            data-hero-reveal
            id="hero-title"
            className="max-w-[13ch] text-[2.4rem] font-extrabold leading-[1.05] tracking-[-0.055em] text-graphite sm:text-5xl lg:text-[4rem]"
          >
            Будматеріали з доставкою у Рівному
          </h1>

          <p className="mt-5 max-w-[42ch] text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            Суміші, фарби, інструмент і кріплення для вашого ремонту — в одному
            місці.
          </p>

          <div className="mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-12 px-5 text-sm font-extrabold sm:text-base"
            >
              <a href="#catalog">
                Перейти до каталогу
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 border-graphite/20 bg-card/80 px-5 text-sm font-extrabold sm:text-base"
            >
              <a href={PHONE_TEL}>
                <Phone className="size-4 text-brand-deep" aria-hidden="true" />
                Зателефонувати
              </a>
            </Button>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <a
              href={PHONE_TEL}
              className="text-sm font-bold tabular-nums text-graphite underline decoration-line underline-offset-4 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {PHONE_DISPLAY}
            </a>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={copyPhoneNumber}
              className="h-8 gap-1.5 px-2 text-xs font-bold text-brand-deep"
            >
              {copyStatus === "Номер скопійовано" ? (
                <Check className="size-3.5" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
              Скопіювати номер
            </Button>
            {copyStatus && (
              <span
                role="status"
                aria-live="polite"
                className="basis-full text-xs font-semibold text-muted-foreground"
              >
                {copyStatus}
              </span>
            )}
          </div>

          <div className="mt-7 flex items-center gap-3 border-l-2 border-brand pl-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-tint">
              <Truck className="size-5 text-brand-deep" aria-hidden="true" />
            </span>
            <p className="text-sm font-bold leading-5 text-graphite">
              Доставка по Рівному
              <span className="block font-medium text-muted-foreground">
                протягом години
              </span>
            </p>
          </div>
        </div>

        <div data-hero-image className="relative md:-mr-4 lg:-mr-10">
          <div className="absolute -left-3 -top-3 z-10 hidden size-16 place-items-center rounded-full border border-sand bg-brand-deep text-center text-[10px] font-extrabold uppercase leading-3 tracking-wider text-white shadow-lg sm:grid">
            Все для
            <br />
            ремонту
          </div>
          <div className="relative overflow-hidden rounded-xl border border-graphite/10 bg-[#c4b8a8] shadow-[0_24px_70px_-34px_rgba(32,33,31,0.6)]">
            <img
              src="/images/hero-materials.jpg"
              alt="Крупний план мішків будівельної суміші та бетонних блоків"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="aspect-[1.15/1] w-full object-cover object-[64%_50%] sm:aspect-[1.35/1] md:aspect-[1.08/1] lg:aspect-[1.22/1]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/55 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white sm:p-6">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/75 sm:text-xs">
                  Для вашого будівництва
                </p>
                <p className="mt-1 text-lg font-extrabold sm:text-2xl">
                  Матеріали для будівництва
                </p>
              </div>
              <ArrowUpRight className="mb-1 size-5" aria-hidden="true" />
            </div>
          </div>
          <div className="absolute -bottom-3 -right-3 hidden size-20 rounded-xl border border-line bg-card p-3 shadow-md sm:block">
            <span className="block text-2xl font-black leading-none text-brand-deep">
              08
            </span>
            <span className="mt-1 block text-[9px] font-extrabold uppercase leading-3 tracking-wider text-muted-foreground">
              категорій
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
