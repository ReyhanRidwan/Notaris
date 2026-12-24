import { useState } from 'react';
import { OFFICE_IDENTITY } from '../data/officeData';

export function ProfileSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="profil"
      aria-labelledby="judul-profil"
      className="border-t border-[#E4DED2] bg-[#F5F2EB]/60 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2
            id="judul-profil"
            className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium text-[#171614]"
          >
            Profil
          </h2>
          <div className="mt-4 h-px w-12 bg-[#8B6B2E]" aria-hidden="true" />

          <div className="mt-7 max-w-[65ch] space-y-5 text-[15px] leading-[1.8] text-[#524E46] sm:text-base">
            <p>
              {OFFICE_IDENTITY.officeTitle} {OFFICE_IDENTITY.officialName} menjalankan
              tugas jabatan sebagai pejabat umum di wilayah Pondok Pinang, Kebayoran
              Lama, Jakarta Selatan.
            </p>
            <p>
              Pelayanan kantor mencakup pembuatan akta autentik dan layanan kenotariatan
              lainnya sesuai kewenangan Notaris, serta pembuatan akta peralihan dan
              pembebanan hak atas tanah maupun bangunan sesuai kewenangan Pejabat Pembuat
              Akta Tanah (PPAT) berdasarkan peraturan perundang-undangan yang berlaku.
            </p>
            <p>
              Situs ini disusun sebagai sarana informasi umum mengenai jenis layanan,
              gambaran dokumen yang lazim disiapkan, lokasi kantor, dan saluran kontak.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure className="overflow-hidden border border-[#E4DED2] bg-[#FCFBF8]">
            {!imageError ? (
              <img
                src={OFFICE_IDENTITY.interiorImagePath}
                alt="Ruang konsultasi bernuansa krem dan kayu gelap"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImageError(true)}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div
                aria-label="Ilustrasi ruang kantor"
                className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#F5F2EB] px-8 text-center"
              >
                <div className="mb-3 h-px w-12 bg-[#8B6B2E]/60" aria-hidden="true" />
                <p className="font-serif text-lg text-[#171614]">{OFFICE_IDENTITY.officeTitle}</p>
                <p className="mt-1 text-sm text-[#524E46]">Pondok Pinang, Jakarta Selatan</p>
              </div>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
