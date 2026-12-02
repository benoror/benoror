import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PDF_REDIRECTS = new Map([
  ['/Ben Orozco - Resume.pdf', '/pdf/Ben Orozco - Resume.pdf'],
  ['/Ben Orozco - Cover Letter.pdf', '/pdf/Ben Orozco - Cover Letter.pdf'],
])

export function middleware(request: NextRequest) {
  let pathname = request.nextUrl.pathname
  try {
    pathname = decodeURIComponent(pathname)
  } catch {
    // keep the raw pathname if it is not valid encoding
  }

  const destination = PDF_REDIRECTS.get(pathname)
  if (!destination) {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = destination
  return NextResponse.redirect(url, 308)
}

export const config = {
  matcher: ['/:file*.pdf'],
}
