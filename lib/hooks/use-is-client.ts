"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/** True only once mounted on the client — without the setState-in-effect pattern. */
export function useIsClient() {
  return useSyncExternalStore(subscribe, () => true, () => false)
}
