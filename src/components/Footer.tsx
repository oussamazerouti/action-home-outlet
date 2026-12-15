import React, { useState } from 'react';
import { Check, MapPin, Phone, Mail } from 'lucide-react';
import { CategoryId, Language, PageRoute } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  lang: Language;
  onNavigate: (route: PageRoute, category?: CategoryId) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const t = TRANSLATIONS[lang];
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#252525] text-[#F8F6F1] pt-16 pb-10 border-t border-[#B79A68]/20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-[#F8F6F1]/12">
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl tracking-[0.14em] font-semibold text-white">
              {t.brandName}
            </h3>
            <p className="text-sm leading-relaxed text-[#F8F6F1]/70 max-w-xs">
              {t.footerTagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.14em] text-[#B79A68] font-medium mb-4">
              {t.footerNavTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F8F6F1]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#B79A68] transition-colors cursor-pointer"
                >
                  {t.navShop}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('category', 'vaisselle')}
                  className="hover:text-[#B79A68] transition-colors cursor-pointer"
                >
                  {t.navVaisselle}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('category', 'decoration')}
                  className="hover:text-[#B79A68] transition-colors cursor-pointer"
                >
                  {t.navDecoration}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('category', 'cosmetique')}
                  className="hover:text-[#B79A68] transition-colors cursor-pointer"
                >
                  {t.navCosmetique}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="hover:text-[#B79A68] transition-colors cursor-pointer"
                >
                  {t.adminTitle}
                </button>
              </li>
            </ul>
          </div>

          {/* Showroom & Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.14em] text-[#B79A68] font-medium mb-4">
              {t.footerShowroomTitle}
            </h4>
            <ul className="space-y-3 text-sm text-[#F8F6F1]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B79A68] shrink-0 mt-0.5" />
                <span>{t.footerAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B79A68] shrink-0" />
                <span className="tabular-nums" dir="ltr">+213 (0) 23 48 91 20</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B79A68] shrink-0" />
                <span>bonjour@actionhomeoutlet.dz</span>
              </li>
              <li className="text-xs text-[#F8F6F1]/55 pt-1">{t.footerHours}</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.14em] text-[#B79A68] font-medium mb-4">
              {t.footerNewsletterTitle}
            </h4>
            <p className="text-sm text-[#F8F6F1]/70 mb-4">{t.footerNewsletterDesc}</p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-[#B79A68] py-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>{t.footerNewsletterSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footerNewsletterPlaceholder}
                  className="flex-1 min-w-0 h-11 px-3.5 bg-[#F8F6F1]/8 border border-[#F8F6F1]/20 text-xs text-white placeholder:text-[#F8F6F1]/45 focus:outline-none focus:border-[#B79A68]"
                />
                <button
                  type="submit"
                  className="h-11 px-4 bg-[#B79A68] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#9B7F50] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.footerNewsletterBtn}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F6F1]/55">
          <p>{t.footerCopyright}</p>
          <div className="flex items-center gap-6">
            <span>DZD · EUR · USD</span>
            <span>FR · AR · EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
