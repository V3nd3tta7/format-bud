import { useEffect, useRef } from "react"

export function useHomeMotion() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    let revertContext: (() => void) | undefined
    let cancelled = false

    const setupMotion = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ])
      if (cancelled) return

      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "power2.out" } })
        intro
          .fromTo(
            "[data-hero-reveal]",
            { autoAlpha: 1, y: 8 },
            { autoAlpha: 1, y: 0, duration: 0.46, stagger: 0.07 }
          )
          .fromTo(
            "[data-hero-image]",
            { autoAlpha: 1, y: 8 },
            { autoAlpha: 1, y: 0, duration: 0.52 },
            "-=0.16"
          )

        const categoryTiles = gsap.utils.toArray<HTMLElement>(
          "[data-category-tile]"
        )
        if (categoryTiles.length) {
          gsap.fromTo(
            categoryTiles,
            { autoAlpha: 1, y: 8 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.38,
              stagger: 0.045,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "[data-category-grid]",
                start: "top 84%",
                once: true,
              },
            }
          )
        }

        if (window.matchMedia("(min-width: 1024px)").matches) {
          const heroPhoto = root.querySelector<HTMLElement>(
            "[data-hero-image] img"
          )
          if (heroPhoto) {
            gsap.to(heroPhoto, {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-home-hero]",
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            })
          }
        }
      }, root)
      revertContext = () => context.revert()
    }

    void setupMotion()

    return () => {
      cancelled = true
      revertContext?.()
    }
  }, [])

  return rootRef
}
