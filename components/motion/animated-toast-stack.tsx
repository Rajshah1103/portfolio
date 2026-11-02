"use client"
// Adapted from beui.dev/components/motion/animated-toast-stack
// Restyled per opensourceui.in's Toast Notification (components/notifications/toast-notification-banner)

import {
  AlertCircle,
  Bell,
  Check,
  Info,
  LoaderCircle,
  type LucideIcon,
} from "lucide-react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "framer-motion"
import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { createPortal } from "react-dom"
import { EASE_OUT } from "@/lib/ease"
import { useIsClient } from "@/lib/hooks/use-is-client"
import { cn } from "@/lib/utils"

export type ToastStatus = "neutral" | "info" | "loading" | "success" | "error"
export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right"

export type AnimatedToastAction = {
  label: ReactNode
  onClick: (toast: AnimatedToast) => void
}

export type AnimatedToast = {
  id: string
  title: ReactNode
  description?: ReactNode
  status?: ToastStatus
  icon?: ReactNode
  action?: AnimatedToastAction
  duration?: number
  dismissible?: boolean
  createdAt?: number
}

export type ToastInput = Omit<AnimatedToast, "id" | "createdAt"> & { id?: string }

export interface AnimatedToastStackProps {
  toasts: AnimatedToast[]
  onDismiss?: (id: string) => void
  position?: ToastPosition
  maxVisible?: number
  className?: string
}

export interface UseAnimatedToastStackOptions {
  defaultDuration?: number
  limit?: number
}

const STACK_SPRING: Transition = { type: "spring", stiffness: 420, damping: 34, mass: 0.75 }
const CONTENT_TRANSITION = { duration: 0.28, ease: EASE_OUT } as const

const STATUS_ICON: Record<ToastStatus, LucideIcon> = {
  neutral: Bell,
  info: Info,
  loading: LoaderCircle,
  success: Check,
  error: AlertCircle,
}

const STATUS_CLASS: Record<ToastStatus, string> = {
  neutral: "text-muted-foreground bg-primary/[0.05]",
  info: "text-primary bg-primary/10",
  loading: "text-primary bg-primary/10",
  success: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
  error: "text-destructive bg-destructive/10",
}

const POSITION_CLASS: Record<ToastPosition, string> = {
  "top-left": "left-4 top-4",
  "top-center": "left-1/2 top-4 -translate-x-1/2",
  "top-right": "right-4 top-4",
  "bottom-left": "bottom-6 left-4",
  "bottom-center": "bottom-6 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-6 right-4",
}

let idSeed = 0

function createToast(input: ToastInput, defaultDuration: number): AnimatedToast {
  return {
    duration: defaultDuration,
    dismissible: true,
    ...input,
    id: input.id ?? `toast-${Date.now()}-${idSeed++}`,
    createdAt: Date.now(),
  }
}

export function useAnimatedToastStack({
  defaultDuration = 3200,
  limit,
}: UseAnimatedToastStackOptions = {}) {
  const toastTimers = useRef<Map<string, { timer: number; signature: string }>>(new Map())
  const [toasts, setToasts] = useState<AnimatedToast[]>([])

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (input: ToastInput) => {
      const toast = createToast(input, defaultDuration)
      setToasts((current) => {
        const next = [...current, toast]
        return typeof limit === "number" ? next.slice(-limit) : next
      })
      return toast.id
    },
    [defaultDuration, limit],
  )

  useEffect(() => {
    const activeIds = new Set(toasts.map((toast) => toast.id))
    toastTimers.current.forEach((entry, id) => {
      if (!activeIds.has(id)) {
        window.clearTimeout(entry.timer)
        toastTimers.current.delete(id)
      }
    })

    toasts.forEach((toast) => {
      const duration = toast.duration ?? defaultDuration
      const existing = toastTimers.current.get(toast.id)
      const createdAt = toast.createdAt ?? Date.now()
      const signature = `${createdAt}:${duration}`
      if (existing?.signature === signature) return
      if (existing) window.clearTimeout(existing.timer)

      const elapsed = Date.now() - createdAt
      const remaining = Math.max(duration - elapsed, 0)
      const timer = window.setTimeout(() => {
        toastTimers.current.delete(toast.id)
        dismissToast(toast.id)
      }, remaining)
      toastTimers.current.set(toast.id, { timer, signature })
    })
  }, [defaultDuration, dismissToast, toasts])

  useEffect(() => {
    const timers = toastTimers.current
    return () => {
      timers.forEach((entry) => window.clearTimeout(entry.timer))
      timers.clear()
    }
  }, [])

  return useMemo(
    () => ({ toasts, showToast, dismissToast }),
    [toasts, showToast, dismissToast],
  )
}

export function AnimatedToastStack({
  toasts,
  onDismiss,
  position = "bottom-right",
  maxVisible = 3,
  className,
}: AnimatedToastStackProps) {
  const isClient = useIsClient()
  const visibleToasts = toasts.slice(-maxVisible)
  const isBottom = position.startsWith("bottom")

  const stack = (
    <ol
      aria-live="polite"
      aria-atomic="false"
      className={cn(
        "pointer-events-none fixed z-[90] flex w-[calc(100vw-2rem)] max-w-xs gap-2",
        isBottom ? "flex-col-reverse" : "flex-col",
        POSITION_CLASS[position],
        className,
      )}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {visibleToasts.map((toast, index) => (
          <ToastItem key={toast.id} toast={toast} index={index} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </ol>
  )

  if (!isClient) return null
  return createPortal(stack, document.body)
}

const ToastItem = memo(function ToastItem({
  toast,
  index,
  onDismiss,
}: {
  toast: AnimatedToast
  index: number
  onDismiss?: (id: string) => void
}) {
  const reduce = useReducedMotion()
  const status = toast.status ?? "neutral"
  const Icon = STATUS_ICON[status]
  const iconNode = toast.icon ?? <Icon className="h-3.5 w-3.5" />
  const canDismiss = toast.dismissible !== false && Boolean(onDismiss)

  return (
    <motion.li
      layout
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.96, filter: "blur(10px)" }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, x: 32, scale: 0.96, filter: "blur(8px)", transition: { duration: 0.18, ease: EASE_OUT } }
      }
      transition={STACK_SPRING}
      drag={canDismiss && !reduce ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.18}
      onDragEnd={(_, info) => {
        if (!canDismiss || !onDismiss) return
        if (Math.abs(info.offset.x) > 72 || Math.abs(info.velocity.x) > 520) {
          onDismiss(toast.id)
        }
      }}
      className="pointer-events-auto relative will-change-transform"
      style={{ zIndex: 20 - index }}
    >
      <div className="relative overflow-hidden rounded-xl border border-border/80 bg-card/95 px-3 py-2.5 backdrop-blur-xl shadow-[0_4px_24px_-2px_rgba(0,0,0,0.10),0_0_0_1px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_24px_-2px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.03)]">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "inline-flex size-5 shrink-0 items-center justify-center rounded-full",
              STATUS_CLASS[status],
            )}
          >
            {status === "loading" ? (
              <span className="inline-flex animate-spin">{iconNode}</span>
            ) : (
              iconNode
            )}
          </span>

          <div className="min-w-0 flex-1">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={CONTENT_TRANSITION}
            >
              <p className="truncate text-[13px] font-medium leading-tight text-foreground">
                {toast.title}
              </p>
              {toast.description ? (
                <p className="mt-0.5 line-clamp-2 text-xs leading-4 text-muted-foreground">
                  {toast.description}
                </p>
              ) : null}
            </motion.div>
          </div>

          {canDismiss ? (
            <button
              type="button"
              onClick={() => onDismiss?.(toast.id)}
              aria-label="Dismiss"
              className="shrink-0 cursor-pointer px-0.5 text-[11px] text-muted-foreground/70 transition-colors hover:text-foreground"
            >
              ✕
            </button>
          ) : null}
        </div>
      </div>
    </motion.li>
  )
})
