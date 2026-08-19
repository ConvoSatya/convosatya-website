import type Lenis from "lenis";

/* Lets components outside SmoothScrollProvider (Navbar, Footer "back to
   top") route programmatic scrolls through the active Lenis instance
   instead of calling native window.scrollTo directly. Calling native
   scrollTo while Lenis is mid-animation makes Lenis's own rAF loop fight
   it every frame, silently swallowing the native call. */
let activeLenis: Lenis | null = null;

export function setActiveLenis(instance: Lenis | null) {
  activeLenis = instance;
}

export function getActiveLenis(): Lenis | null {
  return activeLenis;
}
