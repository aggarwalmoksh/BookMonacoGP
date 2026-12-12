import { SceneCanvasLoader } from "@/components/canvas/SceneCanvasLoader";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <main className="relative isolate min-h-dvh overflow-hidden bg-[#b9d4e7] text-ivory">
      <SceneCanvasLoader />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(7,11,20,0.76)_0%,rgba(7,11,20,0.46)_32%,rgba(7,11,20,0.06)_73%,transparent_100%),linear-gradient(0deg,rgba(7,11,20,0.56)_0%,transparent_30%)]"
      />

      <header className="absolute inset-x-0 top-0 z-20 mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-5 sm:px-9 sm:py-7 lg:px-14">
        <a
          aria-label={`${siteConfig.name} home`}
          className="flex items-center gap-3 rounded-sm text-ivory focus-visible:outline-ivory"
          href="#home"
        >
          <span aria-hidden="true" className="h-7 w-px bg-champagne sm:h-9" />
          <span className="text-xs font-medium uppercase tracking-[0.24em] sm:text-sm">
            {siteConfig.name}
          </span>
        </a>

        <div className="hidden items-center gap-3 border border-ivory/25 bg-ink/35 px-4 py-2 backdrop-blur-md sm:flex">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#b7d99a]" />
          <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/90">
            Monaco · Midday Riviera
          </p>
        </div>
      </header>

      <section
        aria-labelledby="page-title"
        className="relative z-20 mx-auto flex min-h-dvh w-full max-w-[1600px] flex-col justify-center px-5 pb-36 pt-32 sm:px-9 sm:pb-40 lg:px-14"
        id="home"
      >
        <div className="max-w-[690px]">
          <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.3em] text-champagne sm:mb-7 sm:text-xs">
            Grand Prix · Spatial hospitality
          </p>
          <h1
            className="max-w-[680px] font-display text-[clamp(3.6rem,10vw,8.75rem)] font-light leading-[0.82] tracking-[-0.045em] text-ivory"
            id="page-title"
          >
            The race,
            <br />
            <span className="italic text-ivory/80">in perspective.</span>
          </h1>
          <p className="mt-7 max-w-[430px] text-sm leading-6 text-ivory/78 sm:mt-9 sm:text-base sm:leading-7">
            A first aerial study of Monte Carlo, its hillside landmarks and the turquoise water of Port Hercule.
          </p>
        </div>
      </section>

      <footer className="absolute inset-x-0 bottom-0 z-20 mx-auto flex w-full max-w-[1600px] flex-col gap-3 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-9 sm:pb-7 lg:px-14">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/95">
            Port Hercule · Monaco
          </p>
          <p className="mt-1 text-xs text-ivory/60">Aerial overview · Midday light</p>
        </div>
        <p className="max-w-[390px] text-[10px] leading-4 text-ivory/65 sm:text-right">
          {siteConfig.disclaimer}. Venue geometry is a stylized concept; no tickets or payments are issued.
        </p>
      </footer>
    </main>
  );
}
