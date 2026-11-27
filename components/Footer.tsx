'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const TikTokIcon: React.FC<{ size?: number; className?: string }> = ({ size = 18, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M15.5 3c.4 2.1 1.9 3.9 4 4.5v2.1c-1.6-.1-3.1-.6-4.5-1.5v6.7c0 3.3-2.6 6-5.9 6.2-1.8.1-3.5-.5-4.8-1.7-1.3-1.2-2-2.8-2-4.6 0-3.3 2.7-6 6-6 .5 0 1 .1 1.5.2v2.4c-.5-.2-1-.3-1.5-.3-2 0-3.6 1.6-3.6 3.6s1.6 3.6 3.6 3.6 3.6-1.6 3.6-3.6V3h3.5z"/>
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="relative text-white pt-20 pb-10 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A0F1E 0%, #0D1B35 50%, #0A0F1E 100%)' }}>
      {/* Decorative gold top border */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, transparent, #FFB300, #1A7FD4, #FFB300, transparent)' }} />

      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none" style={{ background: '#FFB300' }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none" style={{ background: '#1A7FD4' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-6">
            <div className="inline-block p-4 rounded-2xl" style={{ background: 'rgba(255,179,0,0.08)', border: '1px solid rgba(255,179,0,0.2)' }}>
              <Image
                src="/assets/pathsala_01.jpeg"
                alt="Pathshala Education Consultancy — Pathsala.edu.np"
                width={96}
                height={96}
                className="h-24 w-auto object-contain bg-white rounded-lg px-3"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              <strong className="text-white">Pathshala Education Consultancy</strong> (Pathsala Educational &amp; Study Abroad Foundation, <span className="text-gray-300">pathsala.edu.np</span>) is a leading consultancy in Nepal for Australia, UK, USA, Canada, Japan &amp; Europe.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/pathshala.edu.np" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(255,179,0,0.08)', border: '1px solid rgba(255,179,0,0.15)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,179,0,0.25)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,179,0,0.08)')}>
                <Facebook size={18} style={{ color: '#FFB300' }} />
              </a>
              <a href="https://www.tiktok.com/@pathshala.education" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(255,179,0,0.08)', border: '1px solid rgba(255,179,0,0.15)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,179,0,0.25)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,179,0,0.08)')}>
                <TikTokIcon size={18} className="text-[#FFB300]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-bold mb-6 tracking-widest uppercase" style={{ color: '#FFB300' }}>
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                { href: '/about/', label: 'About Us' },
                { href: '/study-abroad/', label: 'Study Abroad' },
                { href: '/services/', label: 'Our Services' },
                { href: '/success-stories/', label: 'Success Stories' },
                { href: '/scholarships/', label: 'Scholarships' },
                { href: '/blog/', label: 'Blog' },
                { href: '/contact/', label: 'Contact Us' },
                { href: '/career/', label: 'Careers' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} prefetch={true}
                    className="flex items-center gap-2 hover:text-white transition-colors duration-200 group">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-200 group-hover:scale-150" style={{ background: '#FFB300' }} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h4 className="text-base font-bold mb-6 tracking-widest uppercase" style={{ color: '#FFB300' }}>
              Destinations
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                { href: '/study-abroad/aus/', label: 'Australia' },
                { href: '/study-abroad/uk/', label: 'United Kingdom' },
                { href: '/study-abroad/can/', label: 'Canada' },
                { href: '/study-abroad/usa/', label: 'USA' },
                { href: '/study-abroad/eur/', label: 'Europe Hub' },
                { href: '/study-abroad/eur/germany/', label: 'Study in Germany' },
                { href: '/study-abroad/romania/', label: 'Study in Romania' },
                { href: '/study-abroad/eur/poland/', label: 'Study in Poland' },
                { href: '/study-abroad/eur/estonia/', label: 'Estonia' },
                { href: '/study-abroad/jp/', label: 'Japan' },
                { href: '/study-abroad/nz/', label: 'New Zealand' },
                { href: '/study-abroad/kr/', label: 'South Korea' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} prefetch={true}
                    className="flex items-center gap-2 hover:text-white transition-colors duration-200 group">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-200 group-hover:scale-150" style={{ background: '#1A7FD4' }} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-base font-bold mb-6 tracking-widest uppercase" style={{ color: '#FFB300' }}>
              Contact Us
            </h4>
            <div className="space-y-5 text-sm text-gray-400">
              <p className="leading-relaxed">Have questions? We are here to help you achieve your study abroad dreams.</p>

              <a href="mailto:info@pathsala.edu.np"
                className="flex items-center gap-3 group transition-colors duration-200 hover:text-white">
                <div className="p-2 rounded-lg transition-all duration-200 group-hover:scale-110" style={{ background: 'rgba(255,179,0,0.12)', border: '1px solid rgba(255,179,0,0.25)' }}>
                  <Mail size={17} style={{ color: '#FFB300' }} />
                </div>
                <span>info@pathsala.edu.np</span>
              </a>

              <a
                href="https://www.google.com/maps/search/Pathsala+Education+Consultancy+Baneshwor+Kathmandu+Nepal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group transition-colors duration-200 hover:text-white"
              >
                <div className="p-2 rounded-lg transition-all duration-200 group-hover:scale-110" style={{ background: 'rgba(255,179,0,0.12)', border: '1px solid rgba(255,179,0,0.25)' }}>
                  <MapPin size={17} style={{ color: '#FFB300' }} />
                </div>
                <span>Baneshwor, Kathmandu</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium"
          style={{ borderTop: '1px solid rgba(255,179,0,0.15)' }}>
          <p>© 2026 Pathshala Education Consultancy (Pathsala.edu.np) — Study Abroad Consultancy &amp; Academic Foundation in Nepal. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" prefetch={false} className="hover:text-white transition-colors duration-200">Privacy Policy</Link>
            <Link href="#" prefetch={false} className="hover:text-white transition-colors duration-200">Terms of Service</Link>
            <Link href="#" prefetch={false} className="hover:text-white transition-colors duration-200">Student Consent</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
