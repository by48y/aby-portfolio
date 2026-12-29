import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { IDENTITY, NAV_ROUTES } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--color-espresso)] text-[var(--color-linen)]">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-linen)]"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-coral)]" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight">
                {IDENTITY.name}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
              Studio digital satu orang di {IDENTITY.city}. Mahasiswa {IDENTITY.major}{" "}
              {IDENTITY.institution} ({IDENTITY.studyPeriod}). Portofolio ini menampilkan nilai,
              karya nyata, dan cara berpikir — bukan penawaran paket jasa.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h2 className="font-code text-xs uppercase tracking-[0.14em] text-[var(--color-sand)]">
                Peta Halaman
              </h2>
              <ul className="mt-4 space-y-2.5">
                {NAV_ROUTES.map((route) => (
                  <li key={route.href}>
                    <Link
                      className="inline-flex min-h-[36px] items-center gap-2.5 text-sm text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--color-linen)]"
                      href={route.href}
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--color-coral)]"
                      />
                      <span className="font-code text-xs text-[var(--color-sand)]">
                        {route.index}
                      </span>
                      <span>{route.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-code text-xs uppercase tracking-[0.14em] text-[var(--color-sand)]">
                Tautan Resmi
              </h2>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--color-linen)]"
                    href={IDENTITY.links.github}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span>GitHub · by48y</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--color-linen)]"
                    href={IDENTITY.links.linkedin}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span>LinkedIn · Aby Amanullah</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--color-linen)]"
                    href={IDENTITY.links.instagram}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span>Instagram · @by48y</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--color-linen)]"
                    href={IDENTITY.links.email}
                  >
                    <span>{IDENTITY.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-on-dark)] pt-6 text-xs text-[var(--ink-on-dark-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {IDENTITY.name} · {IDENTITY.city}, Indonesia.
          </p>
          <p className="font-code text-[var(--color-sand)]">
            {IDENTITY.institution} · {IDENTITY.major}
          </p>
        </div>
      </div>
    </footer>
  );
}
