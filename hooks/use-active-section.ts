"use client"

import { useEffect, useState } from "react"

export function useActiveSection(
  sectionIds: readonly string[],
  rootMargin = "-40% 0px -55% 0px"
): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.find((e) => e.isIntersecting)
        if (intersecting) setActiveId(intersecting.target.id)
      },
      { rootMargin, threshold: 0 }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sectionIds, rootMargin])

  return activeId
}
