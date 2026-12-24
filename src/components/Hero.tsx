import { OFFICE_IDENTITY } from '../data/officeData';
import { OfficeLogo } from './OfficeLogo';

export function Hero() {
  return (
    <section
      id="beranda"
      aria-labelledby="judul-utama"
      className="px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Bingkai resmi terinspirasi plang kantor */}
        <div className="relative border border-[#E4DED2] bg-[#FFFFFF] px-6 py-12 sm:px-14 sm:py-20 lg:py-24">
          <div className="pointer-events-none absolute inset-2.5 border border-[#8B6B2E]/25 sm:inset-4" aria-hidden="true" />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
            <OfficeLogo size="lg" className="mb-8 sm:mb-10" />

            <div className="mb-7 h-px w-14 bg-[#8B6B2E]/60 sm:mb-8" aria-hidden="true" />

            <h1
              id="judul-utama"
              className="font-serif text-[clamp(2rem,4.5vw,3.35rem)] leading-[1.15] font-medium tracking-[0.015em] text-[#171614]"
            >
              {OFFICE_IDENTITY.officeTitle}
            </h1>

            <p className="mt-4 font-serif text-[clamp(1.3rem,2.6vw,1.9rem)] leading-[1.3] font-normal tracking-[0.01em] text-[#8B6B2E]">
              {OFFICE_IDENTITY.officialName}
            </p>

            <div className="my-7 h-px w-24 bg-[#E4DED2] sm:my-8" aria-hidden="true" />

            <p className="max-w-lg text-[15px] leading-[1.7] text-[#524E46] sm:text-base">
              {OFFICE_IDENTITY.address}
            </p>

            <div className="mt-9 sm:mt-11">
              <a
                href="#kontak"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#171614] bg-[#171614] px-8 py-3 text-sm font-medium tracking-[0.04em] text-[#FCFBF8] transition-colors duration-150 hover:border-[#8B6B2E] hover:bg-[#8B6B2E]"
              >
                Hubungi Kantor
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
