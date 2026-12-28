import { ArrowRight, BookOpenCheck, Clock, Headphones, Sparkles, TrendingUp } from 'lucide-react';

interface CoverScreenProps {
  onStart: () => void;
  hasSavedProgress: boolean;
  answeredCount: number;
  totalQuestions: number;
}

export function CoverScreen({
  onStart,
  hasSavedProgress,
  answeredCount,
  totalQuestions,
}: CoverScreenProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060913] cover-grid-bg flex flex-col justify-between">
      {/* Ambient architectural lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[900px] rounded-full bg-sky-500/12 blur-[130px]" />
        <div className="absolute bottom-[-160px] right-[-120px] h-[440px] w-[520px] rounded-full bg-indigo-500/14 blur-[120px]" />
        <div className="absolute top-1/3 left-[-140px] h-[360px] w-[360px] rounded-full bg-emerald-500/8 blur-[110px]" />
      </div>

      {/* Minimal top strip */}
      <header className="relative z-10 mx-auto w-full max-w-6xl px-6 py-6 flex items-center justify-between">
        <span className="font-display text-sm font-bold tracking-wider text-sky-300 whitespace-nowrap shrink-0">
          GACOR MISTER JONAS 3
        </span>
        <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
          Edisi Persiapan SNBT 2027
        </span>
      </header>

      {/* Main Hero Focal Anchor */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-10 text-center">
        <p className="mb-5 text-xs sm:text-sm font-medium tracking-[0.18em] text-slate-300/90 uppercase">
          Simulasi Ujian Digital · HOTS Standar Nasional
        </p>

        <h1 className="font-display text-balance text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-50 leading-[1.08]">
          PEMAHAMAN BACAAN DAN MENULIS
        </h1>

        <p className="mt-4 font-display text-balance text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight bg-gradient-to-r from-sky-300 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
          GACOR MISTER JONAS 3
        </p>

        <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
          Platform Latihan dan Try Out SNBT 2027
        </p>

        <p className="mt-2 max-w-xl text-sm text-slate-400 leading-relaxed">
          Dirancang dari struktur dokumen sumber resmi menjadi 20 soal penalaran tingkat tinggi
          dengan stimulus berurutan, pembahasan formal &amp; strategi cepat, narator suara otomatis,
          serta simulasi penilaian IRT.
        </p>

        {/* Dominant Primary Action */}
        <div className="mt-9 flex flex-col items-center gap-3">
          <div className="neon-wave-box rounded-2xl p-[1px]">
            <button
              type="button"
              onClick={onStart}
              className="group relative inline-flex min-h-[56px] items-center justify-center gap-3 rounded-[1.18rem] bg-gradient-to-r from-sky-500 to-indigo-500 px-10 py-4 font-display text-base sm:text-lg font-bold tracking-wide text-slate-950 transition-all duration-200 hover:from-sky-400 hover:to-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913] cursor-pointer whitespace-nowrap"
            >
              <span>{hasSavedProgress ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
              <ArrowRight
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          {hasSavedProgress && (
            <p className="text-xs text-sky-300/90 font-mono-nums">
              Progres sesi tersimpan: {answeredCount} dari {totalQuestions} soal terjawab
            </p>
          )}
        </div>

        {/* Clean feature summary row below hero */}
        <section
          aria-label="Ringkasan Fitur Try Out"
          className="mt-14 grid w-full max-w-4xl grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-slate-800/80 pt-8 text-left"
        >
          <div className="flex flex-col gap-1.5">
            <BookOpenCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <p className="font-display text-sm font-bold text-slate-100">20 Soal · 6 Slide</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              18 pilihan ganda &amp; 2 isian angka sesuai struktur sumber.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <Clock className="h-4 w-4 text-indigo-400" aria-hidden="true" />
            <p className="font-display text-sm font-bold text-slate-100">Simulasi 25 Menit</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Navigasi bernomor dengan penanda soal ditinjau kembali.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <TrendingUp className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <p className="font-display text-sm font-bold text-slate-100">Skor IRT 200–800</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Estimasi simulasi berbasis bobot kesulitan soal &amp; diagnostik.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <Headphones className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <p className="font-display text-sm font-bold text-slate-100">TTS &amp; Pembahasan</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Narator ID/EN otomatis plus analisis formal &amp; cara cepat.
            </p>
          </div>
        </section>
      </main>

      {/* Quiet footer */}
      <footer className="relative z-10 mx-auto w-full max-w-6xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-sky-400/80" aria-hidden="true" />
          GACOR MISTER JONAS 3 · Try Out Pemahaman Bacaan dan Menulis
        </span>
        <span>Latihan Mandiri SNBT 2027</span>
      </footer>
    </div>
  );
}
