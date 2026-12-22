import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Globe } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuItem } from '../ui/dropdown-menu';
import { useLanguage } from '../../context/LanguageContext';

const labels = {
  sv: ['Utbildning','Kalender','Mina sidor','Bli medlem','Om oss','Partners','Ge en gåva','Kontakt','Medlemsområde','Hem','Meny','Byt språk'],
  en: ['Training','Calendar','My pages','Join us','About us','Partners','Donate','Contact','Members area','Home','Menu','Language'],
  ar: ['التدريب','التقويم','صفحتي','انضم إلينا','من نحن','الشركاء','تبرع','تواصل معنا','منطقة الأعضاء','الرئيسية','القائمة','اللغة']
};
const paths = ['/leader-experience','/kalender','/mina-sidor','/bli-medlem','/om-oss','/partners','/donera','/kontakt','/medlemmar','/'];

export default function Header() {
  const { pathname } = useLocation();
  const { language, setLanguage, isRTL } = useLanguage();
  const words = labels[language] || labels.sv;
  const dir = isRTL ? 'rtl' : 'ltr';
  const link = i => (
    <Link key={paths[i]} to={paths[i]} aria-current={pathname === paths[i] ? 'page' : undefined}
      className={'flex items-center min-h-12 rounded-lg px-4 font-semibold hover:bg-haggai-50 focus-visible:outline-offset-2 ' +
        (pathname === paths[i] ? 'bg-haggai-100 underline underline-offset-4' : '')}>
      {words[i]}
    </Link>
  );
  return (
    <header dir={dir} className="fixed inset-x-0 top-0 z-50 border-b bg-white text-haggai">
      <nav className="max-w-7xl mx-auto flex h-20 items-center gap-1 px-3 sm:px-6 lg:gap-3 text-lg">
        <Link to="/" aria-label={words[9]} className="flex-1 min-w-0">
          <img src="/haggai-logo.png" alt="Haggai International" className="w-40 max-w-full max-h-14 object-contain" />
        </Link>
        <div className="hidden lg:flex">{[0,1,2,3].map(link)}</div>
        <DropdownMenu dir={dir}>
          <DropdownMenuTrigger aria-label={words[11]} className="flex gap-1 items-center justify-center min-h-12 min-w-12 px-2 uppercase font-semibold text-base">
            <Globe size={18} aria-hidden />{language}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {Object.entries({sv:'Svenska', en:'English', ar:'العربية'}).map(([code,name]) =>
              <DropdownMenuItem key={code} lang={code} className="min-h-12 px-4 text-lg" onSelect={() => setLanguage(code)}>{name}</DropdownMenuItem>)}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu dir={dir}>
          <DropdownMenuTrigger className="flex items-center gap-2 min-h-12 px-3 rounded-xl text-white bg-haggai font-semibold">
            <Menu size={21} aria-hidden />{words[10]}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={10} className="w-80 max-w-[94vw] max-h-[75dvh] overflow-y-auto p-2 text-haggai">
            {paths.map((path,i) => <DropdownMenuItem key={path} asChild className="text-lg cursor-pointer">{link(i)}</DropdownMenuItem>)}
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </header>
  );
}