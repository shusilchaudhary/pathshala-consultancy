import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Globe,
  Users,
  Award,
  BookOpen,
  Plane,
  FileCheck,
  Quote,
  Compass,
  GraduationCap,
  Phone,
  Star,
} from 'lucide-react';
import { Suspense } from 'react';
import ContactFormNative from '@/app/contact/ContactFormNative';
import ThankYouBanner from '@/components/ThankYouBanner';

const heroDestinations = [
  { name: 'Australia', id: 'aus' },
  { name: 'UK',        id: 'uk' },
  { name: 'Canada',    id: 'can' },
  { name: 'USA',       id: 'usa' },
  { name: 'Europe',    id: 'eur' },
  { name: 'New Zealand', id: 'nz' },
  { name: 'Japan',     id: 'jp' },
  { name: 'South Korea', id: 'kr' },
];

const destinations = [
  { name: 'Australia',  id: 'aus', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=800' },
  { name: 'UK',         id: 'uk',  image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800' },
  { name: 'Canada',     id: 'can', image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&q=80&w=800' },
  { name: 'USA',        id: 'usa', image: '/assets/study_in_usa_01.jpg' },
];

const stats = [
  { value: '1,500+', label: 'Students Placed' },
  { value: '15+',    label: 'Partner Countries' },
  { value: '100+',   label: 'Partner Universities' },
  { value: '5+',     label: 'Years of Excellence' },
];

const services = [
  { icon: <Compass size={22} />, title: 'Career Counselling',    desc: 'We match your profile to the best courses and universities worldwide.', href: '/services/admission/' },
  { icon: <BookOpen size={22} />, title: 'Test Preparation',      desc: 'IELTS, PTE, TOEFL & Japanese language coaching in small batches.', href: '/services/test-prep/' },
  { icon: <FileCheck size={22} />, title: 'Visa Assistance',       desc: 'Meticulous documentation and interview prep for maximum visa success.', href: '/services/visa/' },
  { icon: <Plane size={22} />,    title: 'Pre-Departure Support', desc: 'Accommodation, flights, and alumni network so you land prepared.', href: '/services/' },
];

const steps = [
  { step: '01', title: 'Free Counselling',      icon: <Users size={20} /> },
  { step: '02', title: 'University Selection',  icon: <GraduationCap size={20} /> },
  { step: '03', title: 'Application',           icon: <FileCheck size={20} /> },
  { step: '04', title: 'Visa Processing',       icon: <Globe size={20} /> },
  { step: '05', title: 'Fly Away',              icon: <Plane size={20} /> },
];

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen font-sans text-gray-800">

      {/* ── 1. HERO ─────────────────────────────────────────────── */}
      <section className="relative pb-8 overflow-hidden bg-white">
        {/* Subtle background glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute left-1/4 top-0 w-[300px] h-[300px] bg-amber-50 rounded-full blur-[80px] -translate-y-1/2" />
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-blue-50 rounded-full blur-[80px] translate-y-1/4" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-8 md:pt-14">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">

            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-5">
              <Star size={13} className="text-[#FFB300] fill-[#FFB300]" />
              <span className="text-xs font-bold text-amber-800 tracking-wide">Nepal&apos;s Trusted Study Abroad Partner</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#001F3F] leading-tight tracking-tight mb-4">
              Pathshala Education Consultancy<br className="hidden sm:block" /> in Nepal for Study Abroad 2026
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-500 font-medium max-w-2xl mx-auto mb-6">
              Official portal of Pathshala Education (Pathsala Educational Consultancy &amp; Study Abroad Foundation). 1,500+ students placed in Australia, UK, USA, Canada, Japan &amp; Europe from Baneshwor, Kathmandu.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-7 w-full sm:w-auto">
              <Link
                href="/consultation/"
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-[#001F3F] transition-all hover:opacity-90 shadow-md"
                style={{ background: 'linear-gradient(90deg,#FFB300,#FFC933)' }}
              >
                Book Free Consultation
              </Link>
              <Link
                href="/study-abroad/"
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#001F3F] hover:bg-[#002b55] transition-all"
              >
                Explore Destinations
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Destination pills — horizontal scroll on mobile */}
            <div className="w-full overflow-x-auto pb-2 mb-6 scrollbar-hide -mx-4 px-4">
              <div className="flex gap-2 w-max mx-auto">
                {heroDestinations.map((dest) => (
                  <Link
                    key={dest.id}
                    href={`/study-abroad/${dest.id}/`}
                    className="shrink-0 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold hover:bg-[#001F3F] hover:text-white hover:border-[#001F3F] transition-all shadow-sm whitespace-nowrap"
                  >
                    {dest.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Hero image */}
            <div className="relative w-full max-w-4xl">
              <Image
                src="/assets/pathsala_010.png"
                alt="Nepali students studying abroad — Pathshala Education Consultancy (Pathsala)"
                width={1200}
                height={600}
                className="w-full h-auto object-contain max-h-[38vh] sm:max-h-[45vh]"
                priority
              />
              {/* Floating badges — desktop only */}
              <div className="hidden md:block absolute left-0 top-1/3 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                <p className="text-2xl font-black text-[#001F3F]">5+</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Years of Experience</p>
              </div>
              <div className="hidden md:block absolute right-0 top-1/4 bg-white p-4 rounded-xl shadow-lg border border-gray-100 text-right">
                <p className="text-xl font-black text-[#001F3F]">100+</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Partner Universities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. STATS BAR ────────────────────────────────────────── */}
      <section className="bg-[#001F3F] py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl font-black text-[#FFB300]">{s.value}</p>
                <p className="text-xs sm:text-sm text-blue-200 font-medium mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. WHY TRUST US ─────────────────────────────────────── */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-[#001F3F] mb-3">Why Students Choose Pathshala Consultancy</h2>
            <p className="text-gray-500 text-sm md:text-base">Building strong academic foundations and lasting global careers.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: <Users size={22} />, title: 'Student-First Approach', desc: 'Your goals and budget come first. We only recommend universities that truly match your profile.' },
              { icon: <FileCheck size={22} />, title: 'Complete Transparency', desc: 'No hidden costs or false promises. You are kept informed at every single step.' },
              { icon: <Award size={22} />, title: 'Proven Expertise', desc: 'With 5+ years of experience and certified counsellors, we navigate complex visa rules with confidence.' },
            ].map((c) => (
              <div key={c.title} className="bg-white p-5 sm:p-7 rounded-2xl shadow-sm border border-gray-100">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 text-[#001F3F]" style={{ background: 'rgba(255,179,0,0.12)' }}>
                  {c.icon}
                </div>
                <h3 className="text-base font-bold text-[#001F3F] mb-2">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. STUDY DESTINATIONS ───────────────────────────────── */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8 md:mb-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#001F3F] mb-1">Study Destinations</h2>
              <p className="text-gray-500 text-sm">Top educational hubs around the world.</p>
            </div>
            <Link href="/study-abroad/" className="text-sm font-bold text-[#001F3F] flex items-center gap-1 hover:text-[#FFB300] transition-colors whitespace-nowrap">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          {/* 2-col on mobile, 4-col on desktop, landscape aspect ratio on mobile */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {destinations.map((dest) => (
              <Link key={dest.id} href={`/study-abroad/${dest.id}/`} className="group relative block aspect-[4/3] md:aspect-[3/4] rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                <Image
                  src={dest.image}
                  alt={`Study in ${dest.name} from Nepal`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F]/90 via-[#001F3F]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-3 md:p-6 text-white">
                  <p className="text-[10px] md:text-sm font-medium opacity-80 mb-0.5">Study in</p>
                  <h3 className="text-sm md:text-2xl font-bold">{dest.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. SERVICES ─────────────────────────────────────────── */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-[#001F3F] mb-2">How We Help You</h2>
            <p className="text-gray-500 text-sm">From first query to first day on campus — we are with you.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {services.map((s) => (
              <Link key={s.title} href={s.href} className="group bg-white p-5 md:p-7 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#FFB300]/40 transition-all flex gap-4 items-start">
                <div className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-[#001F3F] group-hover:text-[#FFB300] transition-colors" style={{ background: 'rgba(255,179,0,0.10)' }}>
                  {s.icon}
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-bold text-[#001F3F] mb-1">{s.title}</h3>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. PROOF / TESTIMONIAL ──────────────────────────────── */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#001F3F] mb-4">Real Results, Real Stories</h2>
              <p className="text-gray-500 text-sm md:text-base mb-8 leading-relaxed">
                Our outcomes speak for the quality of our guidance and dedication to every student&apos;s future.
              </p>
              <Link href="/success-stories/" className="inline-flex items-center gap-2 text-sm font-bold text-[#001F3F] border-b-2 pb-1 hover:text-[#FFB300] hover:border-[#FFB300] transition-colors" style={{ borderColor: '#001F3F' }}>
                Read Student Stories <ArrowRight size={14} />
              </Link>
            </div>

            <div className="rounded-2xl p-6 md:p-8 relative" style={{ background: 'linear-gradient(135deg, #0A0F1E, #0D1B35)' }}>
              <Quote size={32} className="text-[#FFB300]/30 absolute top-6 left-6" />
              <div className="relative z-10">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-[#FFB300] fill-[#FFB300]" />
                  ))}
                </div>
                <p className="text-white/90 text-sm md:text-base leading-relaxed italic mb-6">
                  &quot;Pathsala made my dream of studying in Australia a reality. The team handled everything — university application, documentation, and visa — with incredible care. I couldn&apos;t have done it without them.&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[#001F3F] text-lg" style={{ background: '#FFB300' }}>
                    S
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">Sumitra Shrestha</p>
                    <p className="text-xs text-blue-300">Master&apos;s in IT, University of Sydney</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. JOURNEY STEPS ────────────────────────────────────── */}
      <section className="py-12 md:py-20 bg-[#001F3F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Your Journey in 5 Steps</h2>
            <p className="text-blue-300 text-sm">Simple, guided, and stress-free.</p>
          </div>
          {/* Horizontal scroll on mobile */}
          <div className="overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            <div className="flex gap-4 w-max md:w-full md:grid md:grid-cols-5 mx-auto">
              {steps.map((item, index) => (
                <div key={index} className="flex flex-col items-center text-center w-36 md:w-auto shrink-0">
                  <div className="w-14 h-14 rounded-full border-2 flex items-center justify-center mb-3 font-black text-lg transition-colors"
                    style={{ background: 'rgba(255,179,0,0.12)', borderColor: '#FFB300', color: '#FFB300' }}>
                    {item.step}
                  </div>
                  <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. FAQ ──────────────────────────────────────────────── */}
      <section className="py-12 md:py-20 bg-gray-50" aria-labelledby="faq-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold text-[#001F3F] mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-5">
            {[
              {
                q: 'Are Pathshala Education, Pathshala Educational Consultancy, Pathshala Foundation, and PathshalaEducation.edu.np the same?',
                a: 'Yes. Pathshala Education Consultancy (also searched as Pathshala, Pathshala Education, Pathshala Educational, Pathshala Consultancy, and Pathshala Foundation for study abroad) operates its official website at pathshalaeducation.edu.np in Baneshwor, Kathmandu.',
              },
              {
                q: 'What is the best education consultancy in Nepal for study abroad?',
                a: "Pathshala Education Consultancy (Pathsala) is among Nepal's top study abroad consultants, with 1,500+ students placed in Australia, UK, USA, Canada, Japan, and Europe. Our Kathmandu office in Baneshwor offers free consultation.",
              },
              {
                q: 'How does Pathshala Consultancy help Nepali students study abroad?',
                a: 'Pathshala Education Consultancy provides career counselling, academic foundation planning, university selection, visa assistance, IELTS/PTE preparation, and pre-departure support for Australia, UK, USA, Canada, Japan, and Europe.',
              },
              {
                q: 'Is the first consultation free?',
                a: 'Yes. Pathshala Education Consultancy offers a free, no-obligation consultation for all students interested in studying abroad.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl p-5 md:p-6 border border-gray-100 shadow-sm">
                <h3 className="text-sm md:text-base font-bold text-[#001F3F] mb-2">{q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. CTA / CONTACT FORM ───────────────────────────────── */}
      <section id="contact" className="py-12 md:py-20 bg-white">
        <div className="max-w-xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#001F3F] mb-3">Ready to Start Your Journey?</h2>
            <p className="text-gray-500 text-sm md:text-base max-w-md mx-auto">
              Your dream university is waiting. Book a free consultation and get your personalised roadmap today.
            </p>
          </div>
          <Suspense fallback={null}>
            <ThankYouBanner />
          </Suspense>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 md:p-8">
            <ContactFormNative redirectPath="/" />
          </div>
        </div>
      </section>

      {/* ── STICKY MOBILE CTA BAR ───────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-[200] md:hidden" style={{ background: '#001F3F', borderTop: '2px solid #FFB300' }}>
        <div className="flex items-center gap-2 px-4 py-3">
          <Link
            href="/consultation/"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-[#001F3F]"
            style={{ background: 'linear-gradient(90deg,#FFB300,#FFC933)' }}
          >
            Free Consultation
          </Link>
          <a
            href="tel:+9779802377372"
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-white bg-white/10 border border-white/20"
          >
            Call Now
          </a>
        </div>
      </div>

      {/* Bottom padding to prevent sticky bar overlap on mobile */}
      <div className="h-20 md:hidden" />

    </main>
  );
};

export default HomePage;
