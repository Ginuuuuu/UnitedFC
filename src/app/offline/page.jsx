"use client";

import { RefreshCw, Wifi, WifiOff } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ROUTES } from "@/constants";

function subscribeToOnlineStatus(callback) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getClientOnlineSnapshot() {
  return navigator.onLine;
}

function getServerOnlineSnapshot() {
  return false;
}

export default function OfflinePage() {
  const isOnline = useSyncExternalStore(
    subscribeToOnlineStatus,
    getClientOnlineSnapshot,
    getServerOnlineSnapshot,
  );

  return (
    <main className="hero-original-typography flex min-h-[calc(100svh-var(--navbar-height))] items-center overflow-x-clip bg-background">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] py-12 pb-28 sm:py-20">
        <div
          className={`inline-flex items-center gap-2 ${isOnline ? "text-success" : "text-primary"}`}
        >
          {isOnline ? (
            <Wifi size={16} aria-hidden="true" />
          ) : (
            <WifiOff size={16} aria-hidden="true" />
          )}
          <span className="font-body text-xs font-bold uppercase tracking-[0.22em]">
            {isOnline ? "SIGNAL RESTORED • READY" : "NO SIGNAL ON THE TOUCHLINE"}
          </span>
        </div>

        <h1 className="mt-5 font-heading text-[clamp(2.25rem,8vw,6.75rem)] font-extrabold uppercase leading-[0.88] tracking-tight text-heading">
          {isOnline ? "WE ARE SO BACK." : "ZERO BARS. TOUCH GRASS FIRST."}
        </h1>

        <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-text sm:text-lg">
          {isOnline
            ? "Your internet connection just came back online. Reload to sync fresh match logs and club pages."
            : "Your device dropped off the network right before kickoff. Reconnect Wi-Fi or mobile data and hit refresh to rejoin."}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:text-sm"
          >
            <RefreshCw size={15} className="text-accent" aria-hidden="true" />
            <span>Refresh Pitch</span>
          </button>

          <Link
            href={ROUTES.HOME}
            className="inline-flex min-h-[44px] items-center py-2 font-heading text-sm font-bold uppercase tracking-[0.14em] text-primary transition-opacity hover:text-maroon hover:opacity-80 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            Home →
          </Link>
        </div>
      </div>
    </main>
  );
}
