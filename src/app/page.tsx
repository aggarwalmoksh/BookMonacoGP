import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-ink text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_54%_42%,rgba(201,169,106,0.12),transparent_52%)]" />
        <div className="absolute inset-y-0 right-[15%] w-px bg-ivory/[0.06]" />
        <div className="absolute inset-y-0 left-[15%] w-px bg-ivory/[0.06]" />
        <div className="absolute inset-x-0 top-[22%] h-px bg-ivory/[0.06]" />
        <div className="absolute inset-x-0 bottom-[18%] h-px bg-ivory/[0.06]" />
      </div>

      <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-7 sm:px-10 sm:py-9 lg:px-16">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-ivory">
          Circuit <span className="text-champagne">Privé</span>
        </p>
        <p className="text-[0.6rem] uppercase tracking-[0.2em] text-ivory/55">
          Independent concept
        </p>
      </header>

      <section
        aria-labelledby="page-title"
        className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pb-20 pt-10 sm:px-10 lg:px-16"
      >
        <div className="max-w-4xl">
          <p className="mb-7 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-champagne sm:text-xs">
            Monaco · Spatial hospitality
          </p>
          <h1
            id="page-title"
            className="max-w-4xl font-display text-[clamp(3.8rem,10vw,9.5rem)] font-light leading-[0.82] tracking-[-0.045em] text-ivory"
          >
            The race,
            <br />
            <span className="italic text-ivory/75">in perspective.</span>
          </h1>
          <p className="mt-9 max-w-xl text-base leading-7 text-ivory/65 sm:mt-12 sm:text-lg sm:leading-8">
            A considered way to explore trackside grandstands and private yacht
            hospitality around Monaco.
          </p>

          <div className="mt-14 flex max-w-md items-center gap-4 border-t border-ivory/15 pt-5 sm:mt-16">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
            />
            <p className="text-xs leading-5 text-ivory/55 sm:text-sm">
              The interactive spatial experience is in preparation.
            </p>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-6 pb-7 text-[0.58rem] uppercase tracking-[0.16em] text-ivory/40 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:pb-9 lg:px-16">
        <p>{siteConfig.disclaimer}</p>
        <p>No tickets or payments are issued.</p>
      </footer>
    </main>
  );
}
