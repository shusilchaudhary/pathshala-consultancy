'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ChevronDown, Menu, X, Phone, Mail, MessageCircle } from 'lucide-react';

// ── Contact details (update as needed) ──────────────────────────
const PHONE_NUMBER    = '+977-9802377372';
const PHONE_TEL       = 'tel:+9779802377372';
const WHATSAPP_NUMBER = '+977-9802377372';          // ← replace with real WhatsApp number
const WHATSAPP_LINK   = 'https://wa.me/9779802377372'; // ← replace with real wa.me link
const EMAIL           = 'info@pathsala.edu.np';
const EMAIL_LINK      = 'mailto:info@pathsala.edu.np';
// ────────────────────────────────────────────────────────────────

const Navbar: React.FC = () => {
  const router = useRouter();
  const [isScrolled, setIsScrolled]           = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);

  const prefetchAll = (paths: string[]) => () => paths.forEach((p) => router.prefetch(p));
  const studyAbroadPaths   = ['/study-abroad/aus/', '/study-abroad/uk/', '/study-abroad/usa/', '/study-abroad/can/', '/study-abroad/eur/', '/study-abroad/jp/', '/study-abroad/kr/', '/study-abroad/nz/'];
  const scholarshipPaths   = ['/scholarships/', '/scholarships/uk-for-nepali-students/', '/scholarships/canada-for-nepali-students/', '/scholarships/australia-for-nepali-students/', '/scholarships/new-zealand-for-nepali-students/', '/scholarships/south-korea-for-nepali-students/', '/scholarships/japan-for-nepali-students/', '/scholarships/germany-for-nepali-students/', '/scholarships/usa-for-nepali-students/'];
  const servicePaths       = ['/services/', '/services/online-counselling/', '/services/admission/', '/services/visa/', '/services/personality-test/'];
  const testPrepPaths      = ['/services/test-prep/', '/services/test-prep/ielts/', '/services/test-prep/german/', '/services/test-prep/japanese/'];
  const resourcePaths      = ['/about/', '/events/', '/success-stories/', '/career/', '/blog/', '/consultation/'];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    {
      name: 'Study Abroad',
      href: '/study-abroad',
      dropdown: [
        { name: 'Study in Australia',    href: '/study-abroad/aus/' },
        { name: 'Study in UK',           href: '/study-abroad/uk/' },
        { name: 'Study in Canada',       href: '/study-abroad/can/' },
        { name: 'Study in USA',          href: '/study-abroad/usa/' },
        { name: 'Study in Europe',       href: '/study-abroad/eur/' },
        { name: 'Study in Japan',        href: '/study-abroad/jp/' },
        { name: 'Study in South Korea',  href: '/study-abroad/kr/' },
        { name: 'Study in New Zealand',  href: '/study-abroad/nz/' },
      ],
    },
    {
      name: 'Scholarships',
      href: '/scholarships',
      dropdown: [
        { name: 'Scholarship in UK',          href: '/scholarships/uk-for-nepali-students/' },
        { name: 'Scholarship in Canada',      href: '/scholarships/canada-for-nepali-students/' },
        { name: 'Scholarship in Australia',   href: '/scholarships/australia-for-nepali-students/' },
        { name: 'Scholarship in New Zealand', href: '/scholarships/new-zealand-for-nepali-students/' },
        { name: 'Scholarship in South Korea', href: '/scholarships/south-korea-for-nepali-students/' },
        { name: 'Scholarship in Japan',       href: '/scholarships/japan-for-nepali-students/' },
        { name: 'Scholarship in Germany',     href: '/scholarships/germany-for-nepali-students/' },
        { name: 'Scholarship in USA',         href: '/scholarships/usa-for-nepali-students/' },
      ],
    },
    {
      name: 'Services',
      href: '/services',
      dropdown: [
        { name: 'Online Meeting',       href: '/services/online-counselling/' },
        { name: 'Admission Counselling',href: '/services/admission/' },
        { name: 'Student Visa Services',href: '/services/visa/' },
        { name: 'Personality Assessment',href: '/services/personality-test/' },
      ],
    },
    {
      name: 'Test Preparation',
      href: '/services/test-prep/',
      dropdown: [
        { name: 'IELTS Preparation',         href: '/services/test-prep/ielts/' },
        { name: 'German Language',           href: '/services/test-prep/german/' },
        { name: 'Japanese Language (JLPT)',   href: '/services/test-prep/japanese/' },
      ],
    },
    {
      name: 'Resources',
      href: '/blog',
      dropdown: [
        { name: 'About Us',       href: '/about/' },
        { name: 'Events',         href: '/events/' },
        { name: 'Success Stories',href: '/success-stories/' },
        { name: 'Career',         href: '/career/' },
      ],
    },
    { name: 'Blog', href: '/blog/' },
  ];

  return (
    <>
      {/* ── TOP CONTACT BAR ─────────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-[120] bg-[#001F3F]" style={{ borderBottom: '1px solid rgba(255,179,0,0.2)' }}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between h-10">

          {/* Left: location tag */}
          <a
            href="https://www.google.com/maps/search/Pathsala+Education+Consultancy+Baneshwor+Kathmandu+Nepal"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block text-xs text-gray-400 font-medium tracking-wide hover:text-[#FFB300] transition-colors"
          >
            Baneshwor, Kathmandu &nbsp;|&nbsp; Pathshala Education Consultancy (Pathsala)
          </a>

          {/* Right: contact links */}
          <div className="flex items-center gap-1 sm:gap-3">
            {/* Phone */}
            <a
              href={PHONE_TEL}
              aria-label="Call us"
              className="flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold text-white hover:text-[#FFB300] transition-colors group"
            >
              <Phone size={13} className="text-[#FFB300] group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">{PHONE_NUMBER}</span>
              <span className="sm:hidden">Call</span>
            </a>

            <span className="text-gray-600 text-xs hidden sm:inline">|</span>

            {/* WhatsApp */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp us"
              className="flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold text-white hover:text-green-400 transition-colors group"
            >
              <MessageCircle size={13} className="text-green-400 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">{WHATSAPP_NUMBER}</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            <span className="text-gray-600 text-xs hidden sm:inline">|</span>

            {/* Email */}
            <a
              href={EMAIL_LINK}
              aria-label="Email us"
              className="flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold text-white hover:text-[#FFB300] transition-colors group"
            >
              <Mail size={13} className="text-[#FFB300] group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline">{EMAIL}</span>
              <span className="md:hidden">Email</span>
            </a>

          </div>
        </div>
      </div>

      {/* ── MAIN NAV ────────────────────────────────────────────── */}
      <nav
        className={`fixed left-0 right-0 z-[110] transition-all duration-300 ${
          isScrolled ? 'shadow-lg' : ''
        }`}
        style={{ top: '40px', background: '#fff' }}
      >
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between" style={{ borderBottom: '2px solid #FFB300' }}>

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src="/assets/pathsala_01.jpeg"
                alt="Pathshala Education Consultancy — PathshalaEducation.edu.np"
                width={190}
                height={180}
                className="h-[70px] w-auto object-contain transition-all"
                priority
              />
            </Link>
          </div>

          {/* Desktop nav items */}
          <div className="hidden xl:flex flex-1 items-center justify-center px-4">
            <div className="flex items-center space-x-1 2xl:space-x-3">
              {navItems.map((item) => (
                <div key={item.name} className="relative group">
                  <Link
                    href={item.href === '/' ? '/' : item.href + '/'}
                    onMouseEnter={item.dropdown ? prefetchAll(
                      item.name === 'Study Abroad'    ? studyAbroadPaths :
                      item.name === 'Scholarships'    ? scholarshipPaths :
                      item.name === 'Services'        ? servicePaths :
                      item.name === 'Test Preparation'? testPrepPaths :
                      item.name === 'Resources'       ? resourcePaths : []
                    ) : undefined}
                    prefetch={!!item.dropdown}
                    className="relative text-[#001F3F] font-bold font-['Nunito'] tracking-wide flex items-center gap-1 py-5 px-2 text-sm 2xl:text-[15px] whitespace-nowrap transition-colors hover:text-[#FFB300] group-hover:text-[#FFB300]"
                  >
                    {/* gold underline on hover */}
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFB300] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                    {item.name}
                    {item.dropdown && (
                      <ChevronDown size={13} className="group-hover:rotate-180 transition-transform mt-0.5" />
                    )}
                  </Link>

                  {item.dropdown && (
                    <div className="absolute top-full left-0 mt-0 w-64 bg-white shadow-2xl rounded-b-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border-t-2 border-[#FFB300] py-2 z-50">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          prefetch={true}
                          className="flex items-center gap-2 px-5 py-2.5 text-sm font-['Nunito'] font-semibold text-gray-600 hover:bg-amber-50 hover:text-[#001F3F] transition-colors border-l-2 border-transparent hover:border-[#FFB300] mx-1 rounded-r"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center gap-3 flex-shrink-0">
            <Link
              href="/consultation/"
              prefetch={true}
              className="px-5 py-2 rounded-lg text-sm font-bold text-[#001F3F] transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(90deg, #FFB300, #FFC933)' }}
            >
              Book a Free Consultation
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden text-[#001F3F] p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* ── MOBILE MENU ───────────────────────────────────────── */}
        <div
          className={`fixed left-0 right-0 bottom-0 bg-white z-[90] transition-transform duration-300 xl:hidden overflow-y-auto`}
          style={{ top: '110px', transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(100%)' }}
        >
          {/* Mobile contact strip */}
          <div className="flex items-center justify-around py-3 px-4" style={{ background: '#001F3F' }}>
            <a href={PHONE_TEL} className="flex flex-col items-center gap-1 text-white text-xs font-semibold">
              <Phone size={18} className="text-[#FFB300]" />
              Call
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 text-white text-xs font-semibold">
              <MessageCircle size={18} className="text-green-400" />
              WhatsApp
            </a>
            <a href={EMAIL_LINK} className="flex flex-col items-center gap-1 text-white text-xs font-semibold">
              <Mail size={18} className="text-[#FFB300]" />
              Email
            </a>
            <Link
              href="/consultation/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-1.5 rounded-full text-xs font-bold text-[#001F3F]"
              style={{ background: 'linear-gradient(90deg, #FFB300, #FFC933)' }}
            >
              Free Consult
            </Link>
          </div>

          {/* Mobile nav items */}
          <div className="flex flex-col px-6 py-4 space-y-1 pb-20">
            {navItems.map((item) => (
              <div key={item.name} className="border-b border-gray-100">
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => setExpandedMobileItem(expandedMobileItem === item.name ? null : item.name)}
                      className="w-full flex items-center justify-between py-4 text-base font-bold font-['Nunito'] text-[#001F3F] focus:outline-none"
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${expandedMobileItem === item.name ? 'rotate-180 text-[#FFB300]' : 'text-gray-400'}`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${expandedMobileItem === item.name ? 'max-h-[600px] opacity-100 mb-2' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="pl-4 space-y-1 border-l-2 border-[#FFB300] ml-1 mb-3">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            prefetch={true}
                            className="block text-sm text-gray-600 font-['Nunito'] font-semibold py-2 hover:text-[#001F3F] transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-4 text-base font-bold font-['Nunito'] text-[#001F3F] hover:text-[#FFB300] transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
