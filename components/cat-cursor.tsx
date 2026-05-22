"use client"

import { useEffect } from "react"
import { catConfig } from "@/lib/cat-config"

export function CatCursor() {
  useEffect(() => {
    if (!catConfig.enabled) return

    const isReducedMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (isReducedMotion) return

    // Only show on non-touch devices
    if (window.matchMedia("(hover: none)").matches) return

    const nekoEl = document.createElement("div")

    let nekoPosX = 32
    let nekoPosY = 32
    let mousePosX = 0
    let mousePosY = 0
    let frameCount = 0
    let idleTime = 0
    let idleAnimation: string | null = null
    let idleAnimationFrame = 0

    const nekoSpeed = 10
    const spriteSets: Record<string, [number, number][]> = {
      idle: [[-3, -3]],
      alert: [[-7, -3]],
      scratchSelf: [[-5, 0], [-6, 0], [-7, 0]],
      scratchWallN: [[0, 0], [0, -1]],
      scratchWallS: [[-7, -1], [-6, -2]],
      scratchWallE: [[-2, -2], [-2, -3]],
      scratchWallW: [[-4, 0], [-4, -1]],
      tired: [[-3, -2]],
      sleeping: [[-2, 0], [-2, -1]],
      N: [[-1, -2], [-1, -3]],
      NE: [[0, -2], [0, -3]],
      E: [[-3, 0], [-3, -1]],
      SE: [[-5, -1], [-5, -2]],
      S: [[-6, -3], [-7, -2]],
      SW: [[-5, -3], [-6, -1]],
      W: [[-4, -2], [-4, -3]],
      NW: [[-1, 0], [-1, -1]],
    }

    // Restore persisted position
    try {
      const stored = JSON.parse(window.localStorage.getItem("oneko") ?? "null")
      if (stored) {
        nekoPosX = stored.nekoPosX
        nekoPosY = stored.nekoPosY
        mousePosX = stored.mousePosX
        mousePosY = stored.mousePosY
        frameCount = stored.frameCount
        idleTime = stored.idleTime
        idleAnimation = stored.idleAnimation
        idleAnimationFrame = stored.idleAnimationFrame
        nekoEl.style.backgroundPosition = stored.bgPos ?? ""
      }
    } catch {}

    nekoEl.id = "oneko"
    nekoEl.setAttribute("aria-hidden", "true")
    nekoEl.style.width = "32px"
    nekoEl.style.height = "32px"
    nekoEl.style.position = "fixed"
    nekoEl.style.pointerEvents = "none"
    nekoEl.style.imageRendering = "pixelated"
    nekoEl.style.left = `${nekoPosX - 16}px`
    nekoEl.style.top = `${nekoPosY - 16}px`
    nekoEl.style.zIndex = "2147483647"
    nekoEl.style.backgroundImage = `url(/oneko/oneko.gif)`
    document.body.appendChild(nekoEl)

    const onMouseMove = (e: MouseEvent) => {
      mousePosX = e.clientX
      mousePosY = e.clientY
    }
    document.addEventListener("mousemove", onMouseMove)

    const onUnload = () => {
      window.localStorage.setItem(
        "oneko",
        JSON.stringify({
          nekoPosX, nekoPosY, mousePosX, mousePosY,
          frameCount, idleTime, idleAnimation, idleAnimationFrame,
          bgPos: nekoEl.style.backgroundPosition,
        })
      )
    }
    window.addEventListener("beforeunload", onUnload)

    function setSprite(name: string, frame: number) {
      const sprites = spriteSets[name]
      if (!sprites) return
      const sprite = sprites[frame % sprites.length]
      nekoEl.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`
    }

    function resetIdleAnimation() {
      idleAnimation = null
      idleAnimationFrame = 0
    }

    function idle() {
      idleTime += 1
      if (idleTime > 10 && Math.floor(Math.random() * 200) === 0 && idleAnimation === null) {
        const options = ["sleeping", "scratchSelf"]
        if (nekoPosX < 32) options.push("scratchWallW")
        if (nekoPosY < 32) options.push("scratchWallN")
        if (nekoPosX > window.innerWidth - 32) options.push("scratchWallE")
        if (nekoPosY > window.innerHeight - 32) options.push("scratchWallS")
        idleAnimation = options[Math.floor(Math.random() * options.length)]
      }
      switch (idleAnimation) {
        case "sleeping":
          if (idleAnimationFrame < 8) { setSprite("tired", 0); break }
          setSprite("sleeping", Math.floor(idleAnimationFrame / 4))
          if (idleAnimationFrame > 192) resetIdleAnimation()
          break
        case "scratchWallN":
        case "scratchWallS":
        case "scratchWallE":
        case "scratchWallW":
        case "scratchSelf":
          setSprite(idleAnimation, idleAnimationFrame)
          if (idleAnimationFrame > 9) resetIdleAnimation()
          break
        default:
          setSprite("idle", 0)
          return
      }
      idleAnimationFrame += 1
    }

    function frame() {
      frameCount += 1
      const diffX = nekoPosX - mousePosX
      const diffY = nekoPosY - mousePosY
      const distance = Math.sqrt(diffX ** 2 + diffY ** 2)

      if (distance < nekoSpeed || distance < 48) { idle(); return }

      idleAnimation = null
      idleAnimationFrame = 0

      if (idleTime > 1) {
        setSprite("alert", 0)
        idleTime = Math.min(idleTime, 7)
        idleTime -= 1
        return
      }

      let direction = ""
      direction += diffY / distance > 0.5 ? "N" : ""
      direction += diffY / distance < -0.5 ? "S" : ""
      direction += diffX / distance > 0.5 ? "W" : ""
      direction += diffX / distance < -0.5 ? "E" : ""
      setSprite(direction, frameCount)

      nekoPosX -= (diffX / distance) * nekoSpeed
      nekoPosY -= (diffY / distance) * nekoSpeed
      nekoPosX = Math.min(Math.max(16, nekoPosX), window.innerWidth - 16)
      nekoPosY = Math.min(Math.max(16, nekoPosY), window.innerHeight - 16)

      nekoEl.style.left = `${nekoPosX - 16}px`
      nekoEl.style.top = `${nekoPosY - 16}px`
    }

    let lastTimestamp: number | undefined
    function onAnimationFrame(ts: number) {
      if (!nekoEl.isConnected) return
      if (!lastTimestamp) lastTimestamp = ts
      if (ts - lastTimestamp > 100) {
        lastTimestamp = ts
        frame()
      }
      window.requestAnimationFrame(onAnimationFrame)
    }
    window.requestAnimationFrame(onAnimationFrame)

    return () => {
      document.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("beforeunload", onUnload)
      nekoEl.remove()
    }
  }, [])

  return null
}
