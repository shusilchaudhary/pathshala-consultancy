import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, ExternalLink, ChevronRight } from 'lucide-react';

const ContactFormNative = dynamic(() => import('./ContactFormNative'), {
  loading: () => <div className="h-[400px] w-full animate-pulse bg-gray-50 rounded-xl flex items-center justify-center">Loading form...</div>,
});
export const metadata: Metadata = {
  title: 'Contact Pathshala Education Consultancy | Baneshwor, Kathmandu',
  description: 'Contact Pathshala Education Consultancy (Pathsala Educational & Foundation) in Baneshwor, Kathmandu. Call +977-9802377372 for a free study abroad consultation. Sun-Fri 9AM-6PM.',
  keywords: 'contact pathshala, pathshala education, pathshala consultancy, pathshala kathmandu, contact pathsala, education consultancy contact nepal',
  alternates: {
    canonical: 'https://www.pathshalaeducation.edu.np/contact/',
  },
  openGraph: {
    title: 'Contact Pathshala Education Consultancy | Baneshwor, Kathmandu',
    description: 'Call +977-9802377372 or visit Baneshwor, Kathmandu for a free study abroad consultation.',
    url: 'https://www.pathshalaeducation.edu.np/contact/',
  },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pathshalaeducation.edu.np/' },
        { '@type': 'ListItem', position: 2, name: 'Contact Us', item: 'https://www.pathshalaeducation.edu.np/contact/' },
      ],
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://www.pathshalaeducation.edu.np/#contact',
      name: 'Pathshala Education Consultancy',
      alternateName: ['Pathsala Education Consultancy', 'Pathshala Education', 'Pathshala Consultancy', 'Pathshala Foundation'],
      url: 'https://www.pathshalaeducation.edu.np',
      telephone: '+977-9802377372',
      email: 'info@pathsala.edu.np',
      address: {
        '@type': 'PostalAddress',
        name: 'Head Office',
        streetAddress: 'Baneshwor',
        addressLocality: 'Kathmandu',
        addressRegion: 'Bagmati',
        addressCountry: 'NP',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do I contact Pathsala Education Consultancy?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Call 9802377372 or visit our office at Baneshwor, Kathmandu. Email info@pathsala.edu.np. Free consultation Sun-Fri 9AM-6PM.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where is Pathsala located in Nepal?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pathsala Education Consultancy is located at Baneshwor, Kathmandu. Free study abroad consultation available.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are Pathsala office hours?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sunday to Friday, 9:00 AM - 6:00 PM.',
          },
        },
      ],
    },
  ],
};

export default function ContactPage() {
  const branches = [
    {
      name: 'Head Office',
      address: 'Baneshwor, Kathmandu',
      phone: '9802377372',
      hours: 'Sun-Fri: 9:00 AM - 6:00 PM',
      mapsLink: 'https://www.google.com/maps/search/Pathsala+Education+Consultancy+Baneshwor+Kathmandu+Nepal',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-blue-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      {/* Breadcrumb */}
      <section className="pt-28 pb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-600" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#001F3F] font-medium">Home</Link>
            <ChevronRight className="inline mx-1.5 align-middle" size={14} />
            <span className="text-[#001F3F] font-semibold">Contact Us</span>
          </nav>
        </div>
      </section>
      {/* Hero Section */}
      <section className="pt-6 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-[#001F3F] mb-6">
              Contact Pathsala
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Have questions about studying abroad? Reach out to our office in Baneshwor, Kathmandu—or fill the form below for a free consultation.
            </p>
            <p className="mt-4 text-sm text-gray-500">
              <Link href="/consultation/" className="text-blue-600 font-semibold hover:underline">Book free consultation</Link>
              {' · '}
              <Link href="/study-abroad/" className="text-blue-600 font-semibold hover:underline">Study abroad destinations</Link>
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-8 mb-16 max-w-sm mx-auto">
            {branches.map((branch, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-xl font-bold text-[#001F3F] mb-4">{branch.name}</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <p className="text-gray-600">{branch.address}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                    <a href={`tel:${branch.phone}`} className="text-gray-600 hover:text-blue-600">{branch.phone}</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-blue-600 shrink-0" />
                    <p className="text-gray-600">{branch.hours}</p>
                  </div>
                  <a
                    href={branch.mapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-[#001F3F] font-semibold hover:text-blue-600 transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    View on Google Maps
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Section - AEO */}
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-2xl font-bold text-[#001F3F] mb-8 text-center">Contact Pathsala – FAQ</h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-[#001F3F] mb-2">How do I contact Pathsala Education Consultancy?</h3>
                <p className="text-gray-600">Call 9802377372 or visit us at Baneshwor, Kathmandu. Email info@pathsala.edu.np. Free consultation Sun-Fri 9AM-6PM.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-[#001F3F] mb-2">Where is Pathsala located?</h3>
                <p className="text-gray-600">Pathsala is located at Baneshwor, Kathmandu. <Link href="/about/" className="text-blue-600 font-semibold hover:underline">Learn more about us</Link>.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-[#001F3F] mb-2">What are Pathsala office hours?</h3>
                <p className="text-gray-600">Sunday to Friday, 9:00 AM - 6:00 PM.</p>
              </div>
            </div>
          </div>

          {/* Contact Form - native POST to Formsubmit.co (always works) */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl border border-gray-100">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-[#001F3F] mb-2">Send Us a Message</h2>
                <p className="text-gray-500 text-sm">Fill in your details and our experts will reach out to you.</p>
              </div>
              <Suspense fallback={null}>
                <ContactFormNative />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Info */}
      <section className="py-16 bg-[#001F3F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
              <p className="text-blue-200 mb-2">Head Office</p>
              <a href="tel:9802377372" className="text-2xl font-bold text-white hover:text-blue-300">9802377372</a>
            </div>
            <div>
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
              <p className="text-blue-200 mb-2">For general inquiries</p>
              <a href="mailto:info@pathsala.edu.np" className="text-xl font-bold text-white hover:text-blue-300">info@pathsala.edu.np</a>
            </div>
            <div>
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Working Hours</h3>
              <p className="text-blue-200 mb-2">Sunday - Friday</p>
              <p className="text-xl font-bold text-white">9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
