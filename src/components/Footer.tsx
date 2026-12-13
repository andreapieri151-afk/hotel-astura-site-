import { memo } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { HOTEL_INFO, type AppPage } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { REVEAL_ANIMATE, TEXT_TRANSITION, VIEWPORT_ONCE } from '../utils/motion';

interface FooterProps {
  onNavigate: (page: AppPage, sectionId?: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();
const FOOTER_INITIAL = { opacity: 0, y: 16 };
const FOOTER_ANIMATE = REVEAL_ANIMATE;
const FOOTER_VIEWPORT = VIEWPORT_ONCE;
const FOOTER_TRANSITION = TEXT_TRANSITION;

export const Footer = memo(function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer id="contatti" className="border-t border-[#132238]/12 bg-[#FAF8F4] text-[#132238]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-x border-[#132238]/10 px-4 sm:px-8 lg:px-14 py-12 sm:py-14">
          <motion.div
            initial={FOOTER_INITIAL}
            whileInView={FOOTER_ANIMATE}
            viewport={FOOTER_VIEWPORT}
            transition={FOOTER_TRANSITION}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="md:col-span-5 space-y-3 text-sm">
                <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E7B43]">
                  {t.footer.contactsHeading}
                </h3>
                <div className="flex items-start gap-2.5 text-[#132238]/85">
                  <MapPin className="w-4 h-4 text-[#9E7B43] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{HOTEL_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#9E7B43] shrink-0" aria-hidden="true" />
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="text-[#132238] font-medium hover:text-[#9E7B43] transition-colors tabular-nums py-1 inline-block"
                  >
                    {t.footer.telPrefix}: {HOTEL_INFO.phoneRaw}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#9E7B43] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${HOTEL_INFO.email}`}
                    className="text-[#132238]/85 hover:text-[#9E7B43] transition-colors py-1 inline-block break-all"
                  >
                    {HOTEL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="md:col-span-7 space-y-3 text-sm">
                <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E7B43]">
                  {t.footer.exploreHeading}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2.5 text-[#132238]/80">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('home', 'top')}
                      className="hover:text-[#9E7B43] transition-colors py-0.5 inline-block cursor-pointer text-left"
                    >
                      {t.footer.links.hotel}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('camere')}
                      className="hover:text-[#9E7B43] transition-colors py-0.5 inline-block cursor-pointer text-left"
                    >
                      {t.footer.links.rooms}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('territorio')}
                      className="hover:text-[#9E7B43] transition-colors py-0.5 inline-block cursor-pointer text-left"
                    >
                      {t.footer.links.territory}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('acquaviva')}
                      className="hover:text-[#9E7B43] transition-colors py-0.5 inline-block cursor-pointer text-left"
                    >
                      {t.footer.links.restaurant}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('rooftop')}
                      className="hover:text-[#9E7B43] transition-colors py-0.5 inline-block cursor-pointer text-left"
                    >
                      {t.footer.links.rooftop}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('gallery')}
                      className="hover:text-[#9E7B43] transition-colors py-0.5 inline-block cursor-pointer text-left"
                    >
                      {t.footer.links.gallery}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('esperienza')}
                      className="hover:text-[#9E7B43] transition-colors py-0.5 inline-block cursor-pointer text-left"
                    >
                      {t.footer.links.experience}
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#132238]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#132238]/60">
              <p>© {CURRENT_YEAR} {HOTEL_INFO.name} · {t.footer.copyrightSuffix}</p>
              <p className="tabular-nums">{t.footer.receptionNote}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
});
