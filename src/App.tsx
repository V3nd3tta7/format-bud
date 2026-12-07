import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { CategoriesGrid } from "@/sections/home/categories-grid"
import { Featured } from "@/sections/home/featured"
import { Hero } from "@/sections/home/hero"
import { useHomeMotion } from "@/sections/home/use-home-motion"

export default function App() {
  const homeRef = useHomeMotion()

  return (
    <div ref={homeRef} id="top" className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <CategoriesGrid />
        <Featured />
      </main>
      <Footer />
    </div>
  )
}
