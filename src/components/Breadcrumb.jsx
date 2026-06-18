import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/** Accessible breadcrumb trail. Last item is the current page (plain text). */
export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-navy/60 dark:text-white/60">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={i} className="flex items-center gap-1.5">
              {item.to && !last ? (
                <Link to={item.to} className="transition-colors hover:text-gold">
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-navy dark:text-white" aria-current={last ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
              {!last && <ChevronRight size={14} className="text-gold/70" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
