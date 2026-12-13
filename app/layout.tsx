import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import { Toaster } from "@/components/ux/Toast";
import "./globals.css";

/*
 * DIRECTION CONTRACT — Professor Whiskers (Sky Lemon light playful)
 * THESIS: Entertainment drives retention; curriculum-grounded pedagogy drives mastery.
 * OWN-WORLD: A sunlit classroom where a chibi professor cat teaches WAEC/JAMB bite-size lessons on a cream board.
 * STORY: Land on the hero -> try 6 free sandbox turns -> onboard in <45s -> learn in the FSM loop -> track mastery on the dashboard.
 * FIRST VIEWPORT: Centered Baloo headline + one-line WAEC/JAMB sub + [Start Learning][Log In] pill CTAs over particles, 4 clay corner props.
 * FORM: Double-bezel cards (outer p-1.5 rounded-[2rem] ring + cream inner), rounded-full buttons with nested icon circle, Baloo 2 + Nunito.
 * FINISH: Every control real, keyboard-focusable, contrast >= 4.5:1 body, single column <768px, min-h-[100dvh].
 */

export const metadata: Metadata = {
  title: "Professor Whiskers — WAEC & JAMB Tutor",
  description:
    "Bite-size WAEC/SSCE and JAMB UTME lessons with Professor Whiskers, the chibi cat tutor. 7 subjects, roasts included.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css"
        />
      </head>
      <body className="min-h-[100dvh] bg-sky-100 font-body text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to content
        </a>
        {/* floating island pill nav (mt-4 island, hamburger under 640px) */}
        <header className="fixed inset-x-0 top-3 z-50 mt-1 flex justify-center px-3">
          <Nav />
        </header>
        <main id="main" className="min-h-[100dvh]">
          {children}
        </main>
        <Toaster />
        <footer className="border-t-2 border-ink bg-white">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="font-display text-lg font-bold">Professor Whiskers</p>
            <p className="max-w-md text-sm font-semibold text-ink/80">
              Bite-size WAEC &amp; JAMB lessons for SSS1–SSS3. Accuracy over banter — roasts never touch intelligence or identity.
            </p>
            <nav aria-label="Footer" className="flex flex-wrap justify-center gap-2">
              <Link href="/#sandbox" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-ink bg-sky-100 px-4 py-1.5 text-sm font-bold">Sandbox</Link>
              <Link href="/dashboard" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-ink bg-lemon-300 px-4 py-1.5 text-sm font-bold">Dashboard</Link>
            </nav>
          </div>
          <p className="pb-6 text-center text-xs font-semibold text-ink/60">16+ only · Be Nice toggle always available · Made for low-data mobile</p>
        </footer>
      </body>
    </html>
  );
}
