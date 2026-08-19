"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setActiveLenis } from "@/lib/lenis";

/* ScrollTrigger registration + ticker tuning are GSAP-wide, one-time
   setup — not tied to any particular Lenis instance's mount/unmount
   lifecycle, so this runs once at module load rather than inside the
   effect below. Guarded so this module can still be imported during
   server rendering (Next.js evaluates "use client" modules on the
   server too, for the initial HTML pass) without touching `window`. */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.ticker.lagSmoothing(0);
}

/* Restrained, desktop-only smooth scroll for the "/" landing page.
   Low-level Lenis usage — no wrapper/content elements, so it binds
   directly to the native document scroll rather than transforming a
   page wrapper. Instantiated only when the pointer is fine/hoverable
   (desktop trackpad/mouse) and the user hasn't asked for reduced
   motion; both are re-checked live via matchMedia listeners so a
   device-mode or OS-setting change while the tab is open is honored
   immediately, not just on load. */
const DESKTOP_QUERY = "(min-width: 768px) and (hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const bodyLockObserverRef = useRef<MutationObserver | null>(null);
  /* The exact ticker callback added to gsap.ticker, kept by reference so
     cleanup removes precisely this function — gsap.ticker.remove requires
     the same reference that was passed to .add(), not an equivalent one. */
  const tickerFnRef = useRef<((time: number) => void) | null>(null);
  const unsubscribeScrollRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const reducedMotionQuery = window.matchMedia(REDUCED_MOTION_QUERY);

    function shouldRun() {
      return desktopQuery.matches && !reducedMotionQuery.matches;
    }

    function createLenis() {
      if (lenisRef.current) return;
      const lenis = new Lenis({
        autoRaf: false,
        duration: 1.25,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.85,
        orientation: "vertical",
        gestureOrientation: "vertical",
        anchors: true,
        overscroll: false,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
        autoToggle: true,
      });
      lenisRef.current = lenis;
      setActiveLenis(lenis);

      /* autoRaf is off above, so GSAP's ticker is the single RAF loop
         driving both Lenis and ScrollTrigger — this keeps ScrollTrigger's
         cached trigger positions recalculated on the same frame Lenis
         actually moves the page, instead of racing a second independent
         loop. lenis.on() returns its own unsubscribe function, so cleanup
         doesn't need to keep a separate reference to ScrollTrigger.update
         for .off() — this handle is authoritative either way. */
      unsubscribeScrollRef.current = lenis.on("scroll", ScrollTrigger.update);
      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };
      tickerFnRef.current = onTick;
      gsap.ticker.add(onTick);

      /* The Request Access modal locks the background by setting
         document.body.style.overflow = "hidden" — a native-scroll-only
         signal Lenis never looks at, so it would otherwise keep
         smoothly scrolling straight through a "locked" background.
         Mirror that same signal into Lenis's own stop()/start(),
         without touching the modal's code at all: observe the one
         DOM attribute it already toggles. */
      const syncLock = () => {
        if (document.body.style.overflow === "hidden") {
          lenis.stop();
        } else {
          lenis.start();
        }
      };
      syncLock();
      const observer = new MutationObserver(syncLock);
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["style"],
      });
      bodyLockObserverRef.current = observer;
    }

    function destroyLenis() {
      bodyLockObserverRef.current?.disconnect();
      bodyLockObserverRef.current = null;
      if (tickerFnRef.current) {
        gsap.ticker.remove(tickerFnRef.current);
        tickerFnRef.current = null;
      }
      unsubscribeScrollRef.current?.();
      unsubscribeScrollRef.current = null;
      lenisRef.current?.destroy();
      lenisRef.current = null;
      setActiveLenis(null);
    }

    function sync() {
      if (shouldRun()) {
        createLenis();
      } else {
        destroyLenis();
      }
    }

    sync();

    desktopQuery.addEventListener("change", sync);
    reducedMotionQuery.addEventListener("change", sync);

    return () => {
      desktopQuery.removeEventListener("change", sync);
      reducedMotionQuery.removeEventListener("change", sync);
      destroyLenis();
    };
  }, [pathname]);

  return <>{children}</>;
}
