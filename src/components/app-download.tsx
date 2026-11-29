"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AndroidLogo, CheckCircle, DownloadSimple, X } from "./icons";
import { buttonClass, type ButtonSize, type ButtonVariant } from "./ui";
import { APP } from "@/lib/site";
import { cn } from "@/lib/cn";

/** true quand le site est affiché dans l'application Android (user-agent ajouté par l'APK). */
function useInApp() {
  const [inApp, setInApp] = useState(false);
  useEffect(() => {
    setInApp(navigator.userAgent.includes("PlacoPro237App"));
  }, []);
  return inApp;
}

const BANNER_KEY = "placo-app-banner-closed";

/**
 * Bandeau tout en haut du site : annonce l'application Android, avec animations
 * (icône qui s'agite, reflet qui balaie, bouton qui pulse). Se replie au défilement,
 * peut être fermé (mémorisé 7 jours) et n'apparaît pas dans l'application elle-même.
 */
export function AppBanner({ hidden = false }: { hidden?: boolean }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const closedAt = Number(localStorage.getItem(BANNER_KEY) || 0);
    const inApp = navigator.userAgent.includes("PlacoPro237App");
    setShow(!inApp && Date.now() - closedAt > 7 * 24 * 3600 * 1000);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Réserve la hauteur du bandeau en haut de la page pour qu'il ne recouvre pas le contenu
  useEffect(() => {
    const root = document.documentElement;
    if (show) root.style.setProperty("--app-banner", "3rem");
    else root.style.removeProperty("--app-banner");
    return () => {
      root.style.removeProperty("--app-banner");
    };
  }, [show]);

  const close = () => {
    localStorage.setItem(BANNER_KEY, String(Date.now()));
    setShow(false);
  };

  return (
    <AnimatePresence initial={!reduce}>
      {show && !scrolled && !hidden && (
        <motion.div
          key="app-banner"
          role="region"
          aria-label="Application Android"
          initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className="app-sweep relative isolate overflow-hidden bg-ink text-plaster">
            <div className="container-x flex h-12 items-center justify-center gap-3 sm:gap-4">
              <span aria-hidden className="app-wiggle grid size-8 shrink-0 place-items-center rounded-full bg-[#3DDC84]/15">
                <AndroidLogo weight="fill" className="size-5 text-[#3DDC84]" />
              </span>
              <Link href="/application" className="flex min-w-0 items-center gap-2.5 text-sm hover:text-gold-light">
                <span className="hidden shrink-0 rounded-full bg-gold px-2 py-0.5 text-[0.68rem] font-bold tracking-[0.1em] text-white uppercase sm:inline">
                  Nouveau
                </span>
                <span className="font-semibold leading-tight max-sm:text-[0.8rem]">
                  <span className="whitespace-nowrap sm:hidden">
                    Appli Android
                    <br />
                    disponible !
                  </span>
                  <span className="hidden sm:inline">L&apos;application PLACO PRO 237 pour Android est disponible</span>
                </span>
              </Link>
              <span className="app-ping relative isolate inline-flex shrink-0 rounded-full">
                <a
                  href={APP.apk}
                  download="placo-pro-237.apk"
                  type="application/vnd.android.package-archive"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-gold-gradient px-4 text-[0.82rem] font-bold text-white transition-[filter] hover:brightness-110"
                >
                  Télécharger
                  <DownloadSimple weight="bold" aria-hidden className="app-nudge size-4" />
                </a>
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Fermer l'annonce de l'application"
                className="-mr-2 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-mist transition-colors hover:bg-white/10 hover:text-plaster"
              >
                <X weight="bold" aria-hidden className="size-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Bouton de téléchargement de l'APK. Remplacé par un message quand on est déjà dans l'application. */
export function ApkButton({
  variant = "primary",
  size = "md",
  className,
  label = "Télécharger l'application",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  label?: string;
}) {
  const inApp = useInApp();
  if (inApp) {
    return (
      <p className={cn("inline-flex min-h-11 items-center gap-2 font-semibold", className)}>
        <CheckCircle weight="fill" aria-hidden className="size-5 text-[#3DDC84]" /> Application installée
      </p>
    );
  }
  return (
    <a href={APP.apk} download="placo-pro-237.apk" type="application/vnd.android.package-archive" className={buttonClass(variant, className, size)}>
      <AndroidLogo weight="fill" aria-hidden className="size-5" />
      {label}
      <DownloadSimple weight="bold" aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
    </a>
  );
}
