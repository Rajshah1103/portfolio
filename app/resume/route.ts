import { NextRequest, NextResponse } from "next/server"

// Drop your two PDFs in /public as resume-a.pdf and resume-b.pdf.
// Visitors are randomly assigned a variant on first visit and stay on it.
// Change VARIANT_A / VARIANT_B to swap which file each variant serves.
const VARIANT_A = "/resume-a.pdf"
const VARIANT_B = "/resume-b.pdf"

const COOKIE = "rv"
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180 // 180 days

export async function GET(request: NextRequest) {
  const existing = request.cookies.get(COOKIE)?.value
  const variant = existing === "a" || existing === "b"
    ? existing
    : Math.random() < 0.5 ? "a" : "b"

  const target = variant === "a" ? VARIANT_A : VARIANT_B
  const response = NextResponse.redirect(new URL(target, request.url))

  if (!existing) {
    response.cookies.set(COOKIE, variant, {
      maxAge: COOKIE_MAX_AGE,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    })
  }

  return response
}
