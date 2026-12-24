import { NOTARIS_SERVICES, PPAT_SERVICES, type ServiceItem } from '../data/officeData';

interface ServiceGroupProps {
  heading: string;
  subtitle: string;
  items: ServiceItem[];
}

function ServiceGroup({ heading, subtitle, items }: ServiceGroupProps) {
  return (
    <div className="flex flex-col">
      <div className="border-b border-[#171614]/80 pb-4">
        <h3 className="font-serif text-2xl font-medium text-[#171614] sm:text-[1.75rem]">
          {heading}
        </h3>
        <p className="mt-1.5 text-sm leading-[1.6] text-[#6E695F]">{subtitle}</p>
      </div>

      <ul className="divide-y divide-[#E4DED2]">
        {items.map((item) => (
          <li key={item.title} className="py-6">
            <h4 className="font-serif text-xl leading-[1.3] font-medium text-[#171614]">
              {item.title}
            </h4>
            <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.7] text-[#524E46]">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section
      id="layanan"
      aria-labelledby="judul-layanan"
      className="border-t border-[#E4DED2] bg-[#FCFBF8] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2
            id="judul-layanan"
            className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-medium text-[#171614]"
          >
            Layanan
          </h2>
          <div className="mt-4 h-px w-12 bg-[#8B6B2E]" aria-hidden="true" />
          <p className="mt-6 text-[15px] leading-[1.75] text-[#524E46] sm:text-base">
            Lingkup layanan terbagi ke dalam kewenangan Notaris dan Pejabat Pembuat Akta
            Tanah (PPAT) sesuai ketentuan hukum yang berlaku.
          </p>
        </div>

        <div className="mt-14 grid gap-14 md:grid-cols-2 lg:gap-20">
          <ServiceGroup
            heading="Notaris"
            subtitle="Akta autentik dan layanan dokumen hukum keperdataan."
            items={NOTARIS_SERVICES}
          />
          <ServiceGroup
            heading="PPAT"
            subtitle="Akta perbuatan hukum mengenai hak atas tanah dan bangunan."
            items={PPAT_SERVICES}
          />
        </div>
      </div>
    </section>
  );
}
