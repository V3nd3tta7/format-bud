import { createContext, useContext, useId, useState, type ReactNode } from "react"
import { ChevronDown } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

type AccordionContextValue = {
  expandedValue: string | null
  toggleItem: (value: string) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)

function useAccordion() {
  const context = useContext(AccordionContext)
  if (!context) throw new Error("AccordionItem must be rendered inside Accordion")
  return context
}

type AccordionProps = {
  children: ReactNode
  className?: string
  defaultExpandedValue?: string | null
}

export function Accordion({
  children,
  className,
  defaultExpandedValue = null,
}: AccordionProps) {
  const [expandedValue, setExpandedValue] = useState(defaultExpandedValue)

  return (
    <AccordionContext.Provider
      value={{
        expandedValue,
        toggleItem: (value) =>
          setExpandedValue((current) => (current === value ? null : value)),
      }}
    >
      <div className={cn("relative", className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

type AccordionItemProps = {
  value: string
  title: string
  children: ReactNode
  className?: string
}

export function AccordionItem({
  value,
  title,
  children,
  className,
}: AccordionItemProps) {
  const { expandedValue, toggleItem } = useAccordion()
  const reducedMotion = useReducedMotion()
  const uniqueId = useId()
  const triggerId = `accordion-trigger-${uniqueId}`
  const contentId = `accordion-content-${uniqueId}`
  const expanded = expandedValue === value

  return (
    <section className={cn("border-b border-line last:border-b-0", className)}>
      <h3>
        <button
          id={triggerId}
          type="button"
          aria-expanded={expanded}
          aria-controls={contentId}
          onClick={() => toggleItem(value)}
          className="flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left text-sm font-extrabold text-graphite hover:text-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {title}
          <ChevronDown
            className={cn(
              "size-4 shrink-0 text-muted-foreground transition-transform",
              expanded && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <motion.div
        id={contentId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!expanded}
        inert={!expanded}
        initial={false}
        animate={expanded ? "expanded" : "collapsed"}
        variants={{
          expanded: { height: "auto", opacity: 1 },
          collapsed: { height: 0, opacity: 0 },
        }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
        className="overflow-hidden"
      >
        <div className="pb-3">{children}</div>
      </motion.div>
    </section>
  )
}
