import Link from "next/link";
import { HeroGlbPreview } from "@/components/canvas/HeroGlbPreview";
import { ALL_MOCK_MODULES } from "@/lib/mock/modulesRegistry";

const STEPS = [
  {
    title: "Putar dan pisahkan",
    body: "Seret model 3D, lalu geser Mode Pisah untuk melihat katup dan septum di bagian dalam.",
  },
  {
    title: "Tanya AI Tutor",
    body: "Dapatkan penjelasan Bahasa Indonesia sesuai jenjang SMP atau SMA, lengkap dengan istilah Latin.",
  },
  {
    title: "Uji lewat misi",
    body: "Klik struktur yang tepat pada model 3D, lalu kumpulkan XP dan lencana penguasaan.",
  },
];

export default function MarketingLandingPage() {
  return (
    <main className="flex flex-col bg-cream">
      <header className="flex items-center justify-between border-b border-line px-6 py-5 md:px-16">
        <Link
          href="/"
          className="font-serif text-2xl font-semibold text-ink no-underline"
        >
          Jadi<span className="text-crimson">Dokter</span>
        </Link>
        <nav className="flex items-center gap-5 text-[15px] font-medium md:gap-8">
          <a href="#modul" className="hidden text-muted hover:opacity-80 sm:inline">
            Modul
          </a>
          <a
            href="#cara-belajar"
            className="hidden text-muted hover:opacity-80 sm:inline"
          >
            Cara Belajar
          </a>
          <Link
            href="/play/jantung"
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 font-semibold text-cream hover:opacity-90"
          >
            Mulai Belajar
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-6 py-12 md:px-16 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="flex flex-col gap-6">
          <span className="self-start text-[13px] font-semibold uppercase tracking-[0.08em] text-crimson">
            Anatomi 3D · Persiapan FK
          </span>
          <h1 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            Lihat, putar, lalu benar-benar paham anatomi.
          </h1>
          <p className="max-w-[520px] text-lg leading-relaxed text-muted">
            Bedah jantung lapis demi lapis dalam 3D, tanya AI Tutor dengan
            istilah Latin yang tepat, dan uji pemahamanmu lewat misi
            diagnostik.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/play/jantung"
              className="inline-flex min-h-12 items-center rounded-xl bg-crimson px-7 font-semibold text-white hover:bg-crimson-dark"
            >
              Jelajahi Jantung 3D
            </Link>
            <a
              href="#cara-belajar"
              className="inline-flex min-h-12 items-center rounded-xl border-[1.5px] border-ink px-7 font-semibold text-ink hover:bg-sand"
            >
              Lihat cara kerjanya
            </a>
          </div>
          <p className="text-[13px] text-muted">
            Untuk edukasi pra-kedokteran, bukan alat diagnosis medis.
          </p>
        </div>
        <HeroGlbPreview />
      </section>

      <section
        id="modul"
        className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-6 pb-14 md:px-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-crimson">
              Kurikulum Pra-Kedokteran
            </span>
            <h2 className="mt-1 font-serif text-3xl font-medium tracking-tight">
              12 Modul Sistem Anatomi
            </h2>
          </div>
          <p className="max-w-md text-[15px] text-muted">
            Eksplorasi seluruh 12 sistem anatomi tubuh manusia lengkap dengan
            model 3D interaktif, Mode Pisah, AI Medical Tutor SMP/SMA, dan misi
            diagnostik.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_MOCK_MODULES.map((bundle) => {
            const displayTitle = bundle.module.titleId.includes(":")
              ? bundle.module.titleId.split(":")[0].trim()
              : bundle.module.titleId;
            const isReady = bundle.isReady ?? false;
            const duration = bundle.estDuration ?? "± 15 menit";

            if (isReady) {
              return (
                <Link
                  key={bundle.module.id}
                  href={`/play/${bundle.module.slug}`}
                  className="flex flex-col justify-between gap-3 rounded-[20px] border border-line bg-white p-6 text-ink no-underline transition hover:border-crimson hover:shadow-sm"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#E4F1E8] px-2.5 py-1 text-[11px] font-bold text-[#1E6B3A]">
                        {bundle.groupLabel}
                      </span>
                      <span className="text-xs font-semibold text-muted">
                        {bundle.hotspots.length} struktur · {duration}
                      </span>
                    </div>
                    <span className="font-serif text-[23px] font-semibold leading-snug">
                      {displayTitle}
                    </span>
                    <span className="text-[14px] leading-relaxed text-muted">
                      {bundle.shortDesc}
                    </span>
                  </div>
                  <span className="mt-1 font-semibold text-crimson">
                    Mulai Belajar →
                  </span>
                </Link>
              );
            }

            return (
              <div
                key={bundle.module.id}
                className="flex flex-col justify-between gap-3 rounded-[20px] border border-line/70 bg-white/70 p-6 text-ink/75"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-semibold text-muted">
                      {bundle.groupLabel}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                      Segera
                    </span>
                  </div>
                  <span className="font-serif text-[23px] font-semibold leading-snug text-ink/80">
                    {displayTitle}
                  </span>
                  <span className="text-[14px] leading-relaxed text-muted">
                    {bundle.shortDesc}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1 text-xs font-semibold text-muted">
                  <span>{bundle.hotspots.length} struktur target</span>
                  <span>Dalam pengembangan</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="cara-belajar"
        className="mx-auto w-full max-w-[1280px] px-6 pb-20 md:px-16"
      >
        <h2 className="font-serif text-3xl font-medium tracking-tight">
          Cara belajar di JadiDokter
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, idx) => (
            <li
              key={step.title}
              className="flex flex-col gap-2 rounded-[20px] border border-line bg-white p-7"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-soft font-serif text-lg font-semibold text-crimson-dark">
                {idx + 1}
              </span>
              <span className="mt-1 text-lg font-bold">{step.title}</span>
              <span className="text-[15px] leading-relaxed text-muted">
                {step.body}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
