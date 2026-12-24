import { NAV_ITEMS, OFFICE_IDENTITY } from '../data/officeData';
import { OfficeLogo } from './OfficeLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#E4DED2] bg-[#F5F2EB]/70 px-5 py-12 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <OfficeLogo size="sm" className="mt-0.5" />
            <div>
              <p className="font-serif text-lg font-medium text-[#171614]">
                {OFFICE_IDENTITY.officeTitle}
              </p>
              <p className="mt-0.5 font-serif text-[15px] text-[#8B6B2E]">
                {OFFICE_IDENTITY.officialName}
              </p>
              <p className="mt-2 max-w-md text-xs leading-[1.65] text-[#6E695F]">
                {OFFICE_IDENTITY.address}
              </p>
            </div>
          </div>

          <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-xs text-[#524E46] transition-colors duration-150 hover:text-[#8B6B2E]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-[#E4DED2] pt-6 text-xs text-[#6E695F]">
          <p>
            &copy; 2026 {OFFICE_IDENTITY.officeTitle} {OFFICE_IDENTITY.officialName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
