'use client';

import Link from 'next/link';
import { Calendar, Clock, MapPin, ChevronRight, Bell } from 'lucide-react';
import Image from 'next/image';
import { useEffect } from 'react';

const eventsSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pathshalaeducation.edu.np/' },
        { '@type': 'ListItem', position: 2, name: 'Events', item: 'https://www.pathshalaeducation.edu.np/events/' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What events does Pathsala organise?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Info sessions (Australia, UK, etc.), visa workshops, study abroad fairs, and branch openings. Free consultation available at all events.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where are Pathsala events held?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Baneshwor, Kathmandu. Check the events page for upcoming dates.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I attend a Pathsala study abroad event?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Register via the event CTA or book a free consultation. Follow us on Facebook for announcements.',
          },
        },
      ],
    },
  ],
};

/**
 * Event template structure for backend integration.
 * Replace this with API/fetch data later.
 */
export interface EventData {
  id: string;
  title: string;
  description: string;
  date: string;        // e.g. "March 25, 2026"
  dateRaw?: string;    // ISO for sorting
  time: string;        // e.g. "10:00 AM - 4:00 PM"
  location: string;    // e.g. "Itahari Branch, Sunsari"
  locationLink?: string; // Google Maps URL
  image?: string;     // URL - optional for backend
  type: 'upcoming' | 'past';
  ctaText?: string;   // e.g. "Register Now"
  ctaLink?: string;
}

// Sample events - replace with backend data
const UPCOMING_EVENTS: EventData[] = [
  {
    id: 'evt-001',
    title: 'Study in Australia Info Session',
    description: 'Join our expert counsellors for an in-depth session on studying in Australia. Learn about Subclass 500 visa, GTE requirements, university selection, scholarships, and cost breakdown. Get your questions answered and book a free one-on-one consultation.',
    date: 'April 12, 2026',
    dateRaw: '2026-04-12',
    time: '2:00 PM - 5:00 PM',
    location: 'Pathsala Head Office, Baneshwor, Kathmandu',
    locationLink: 'https://www.google.com/maps/search/Pathsala+Education+Consultancy+Baneshwor+Kathmandu+Nepal',
    image: '/assets/perth_city.jpg',
    type: 'upcoming',
    ctaText: 'Register Now',
    ctaLink: '/consultation/',
  },
];

const PAST_EVENTS: EventData[] = [];

function EventCard({ event }: { event: EventData }) {
  return (
    <article className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
      {/* Optional: image placeholder - add when backend provides image URL */}
      {event.image ? (
        <div className="relative h-52 sm:h-56 bg-gray-100">
          <Image src={event.image} alt={event.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 400px" priority={event.type === 'upcoming'} />
        </div>
      ) : (
        <div className="h-2 bg-gradient-to-r from-[#001F3F] to-blue-600" aria-hidden />
      )}

      <div className="p-6 md:p-8">
        <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#001F3F]" />
            {event.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#001F3F]" />
            {event.time}
          </span>
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-[#001F3F] mb-3">{event.title}</h2>
        <p className="text-gray-600 leading-relaxed mb-4">{event.description}</p>

        {event.location && (
          <div className="flex items-start gap-2 text-gray-600 text-sm mb-6">
            <MapPin className="w-4 h-4 text-[#001F3F] shrink-0 mt-0.5" />
            {event.locationLink ? (
              <a href={event.locationLink} target="_blank" rel="noreferrer" className="hover:text-[#001F3F] hover:underline">
                {event.location}
              </a>
            ) : (
              <span>{event.location}</span>
            )}
          </div>
        )}

        {event.type === 'upcoming' && event.ctaText && event.ctaLink && (
          <Link
            href={event.ctaLink}
            className="inline-flex items-center gap-2 bg-[#001F3F] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#002244] transition-colors"
          >
            {event.ctaText}
            <ChevronRight className="w-5 h-5" />
          </Link>
        )}
      </div>
    </article>
  );
}

export default function EventsPage() {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(eventsSchema);
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-28 pb-20 bg-gradient-to-br from-[#001F3F] via-[#002244] to-[#0a1628] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <nav className="text-sm text-blue-200 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="inline mx-2" size={14} />
            <span className="text-white">Events</span>
          </nav>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Events &amp; Workshops
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join our info sessions, university visits, visa workshops, and study abroad fairs. Connect with our counsellors and take the next step toward your dream destination.
            </p>
            <p className="mt-4 text-sm text-blue-200">
              <Link href="/consultation/" className="text-amber-300 font-semibold hover:underline">Book free consultation</Link>
              {' · '}
              <Link href="/study-abroad/" className="text-amber-300 font-semibold hover:underline">Study abroad</Link>
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#001F3F] mb-2">Upcoming Events</h2>
          <p className="text-gray-600 mb-10">Mark your calendar and join us for our next sessions.</p>

          {UPCOMING_EVENTS.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {UPCOMING_EVENTS.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6">
                <Calendar className="w-8 h-8 text-[#001F3F]" />
              </div>
              <h3 className="text-xl font-bold text-[#001F3F] mb-2">No Upcoming Events</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                We&apos;re planning our next event. Check back soon or get notified when we schedule something new.
              </p>
              <Link
                href="/consultation/"
                className="inline-flex items-center gap-2 bg-[#001F3F] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#002244] transition-colors"
              >
                Book a Free Consultation Instead
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section - AEO */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#001F3F] mb-8 text-center">Events FAQ</h2>
          <div className="space-y-6">
            <div>
              <p className="font-semibold text-[#001F3F] mb-1">What events does Pathsala organise?</p>
              <p className="text-gray-600 text-sm">Info sessions (Australia, UK, etc.), visa workshops, study abroad fairs. Free consultation at all events.</p>
            </div>
            <div>
              <p className="font-semibold text-[#001F3F] mb-1">Where are events held?</p>
              <p className="text-gray-600 text-sm">Baneshwor, Kathmandu. <Link href="/contact/" className="text-blue-600 font-semibold hover:underline">Visit our office</Link>.</p>
            </div>
            <div>
              <p className="font-semibold text-[#001F3F] mb-1">How do I attend?</p>
              <p className="text-gray-600 text-sm">Register via the event link or <Link href="/consultation/" className="text-blue-600 font-semibold hover:underline">book a free consultation</Link>. Follow us on Facebook for updates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#001F3F] mb-2">Past Events</h2>
          <p className="text-gray-600 mb-10">A look back at our recent workshops and milestones.</p>

          {PAST_EVENTS.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PAST_EVENTS.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="bg-slate-50 rounded-2xl border border-gray-200 p-12 text-center">
              <p className="text-gray-500">No past events to display yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Get Notified CTA */}
      <section className="py-16 bg-[#001F3F]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 mb-6">
            <Bell className="w-7 h-7 text-amber-400" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-blue-200 mb-8">
            Follow us on social media or visit our branches to learn about new events, workshops, and free consultations.
          </p>
          <p className="text-blue-200 text-sm mb-6">
            <Link href="/study-abroad/" className="underline font-medium">Study abroad destinations</Link>
            {' · '}
            <Link href="/scholarships/" className="underline font-medium">Scholarships</Link>
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 bg-white text-[#001F3F] px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all"
            >
              <MapPin className="w-5 h-5" />
              Visit Our Branches
            </Link>
            <a
              href="https://www.facebook.com/pathshala.edu.np"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
            >
              Follow on Facebook
            </a>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600 mb-4">
            <Link href="/consultation/" className="text-blue-600 font-semibold hover:underline">Free consultation</Link>
            {' · '}
            <Link href="/study-abroad/" className="text-blue-600 font-semibold hover:underline">Study abroad</Link>
            {' · '}
            <Link href="/contact/" className="text-blue-600 font-semibold hover:underline">Contact</Link>
          </p>
          <Link href="/consultation/" className="inline-flex items-center px-6 py-3 bg-[#001F3F] text-white font-semibold rounded-xl hover:bg-[#003366] transition-colors">
            Book Free Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
