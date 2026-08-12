import Link from "@/components/page-transition"
import { ChevronRight, Home } from "lucide-react"
import { Fragment } from "react"

export interface BreadcrumbItem {
  label: string
  href?: string
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const trail: BreadcrumbItem[] = [{ label: "Home", href: "/" }, ...items]

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#50617a]">
        {trail.map((item, index) => {
          const isLast = index === trail.length - 1
          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 && (
                <ChevronRight data-icon className="size-3.5 text-[#64748d]" />
              )}
              <li>
                {isLast ? (
                  <span
                    aria-current="page"
                    className="font-medium text-[#273951]"
                  >
                    {item.label}
                  </span>
                ) : item.href ? (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#533afd]"
                  >
                    {index === 0 ? (
                      <span className="flex items-center gap-1">
                        <Home data-icon className="size-3.5" />
                        {item.label}
                      </span>
                    ) : (
                      item.label
                    )}
                  </Link>
                ) : (
                  <span>{item.label}</span>
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}