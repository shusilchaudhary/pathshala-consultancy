import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import FAQAccordion from './components/FAQAccordion';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Scholarships in Canada for Nepali Students 2026 | Vanier, University Merit & More',
  description: 'Scholarships in Canada for Nepali students 2026: Vanier CGS, university merit, entrance scholarships. Study permit, IELTS, cost in NPR. Free consultation Baneshwor.',
  keywords: 'scholarships in canada for nepali students, canada scholarship nepal, vanier scholarship nepal, university of toronto scholarship nepal, study in canada with scholarship',
  alternates: { canonical: 'https://www.pathshalaeducation.edu.np/scholarships/canada-for-nepali-students/' },
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  openGraph: {
    type: 'article',
    url: 'https://www.pathshalaeducation.edu.np/scholarships/canada-for-nepali-students/',
    title: 'Scholarships in Canada for Nepali Students 2026',
    description: 'Vanier CGS, university merit, entrance scholarships for Nepali students in Canada. Cost in NPR, PGWP, PR pathway.',
    siteName: 'Pathsala Education Consultancy',
  },
};

const pageData = {
  faqs: [
    {
      question: 'What scholarships are available in Canada for Nepali students?',
      answer: 'Top scholarships in Canada for Nepali students: Vanier Canada Graduate Scholarships (CAD $50,000/year for PhD), university entrance scholarships (CAD $2,000–$30,000), Lester B. Pearson Scholarship at University of Toronto (full funding), and various provincial and university-specific merit awards. Many universities offer automatic merit scholarships based on GPA.',
    },
    {
      question: 'What is the IELTS requirement for Canadian universities?',
      answer: 'Most Canadian universities require IELTS 6.0–6.5 for undergraduate and 6.5–7.0 for postgraduate. Top universities like UBC, University of Toronto, and McGill may require 6.5–7.0. Some accept TOEFL 80–100 or Duolingo English Test.',
    },
    {
      question: 'What is the cost of studying in Canada for Nepali students?',
      answer: 'Tuition: CAD $15,000–$35,000/year. Living costs: CAD $12,000–$18,000/year. Total: CAD $27,000–$53,000/year (NPR 27–53 lakhs). Study permit fee: CAD $150. Work rights: 20 hrs/week off-campus during studies, full-time during scheduled breaks.',
    },
    {
      question: 'Can Nepali students get PR in Canada after studies?',
      answer: 'Yes. Post-Graduation Work Permit (PGWP) allows 8 months to 3 years of work. After gaining Canadian work experience, students can apply for PR through Express Entry (CEC) or Provincial Nominee Programs. Canada is one of the top PR destinations for Nepali graduates.',
    },
    {
      question: 'How do I apply for a Canada study permit from Nepal?',
      answer: 'Apply online via IRCC. Required: acceptance letter from DLI, financial proof (tuition + CAD $10,000 living), valid passport, biometrics (CAD $85), and medical exam if required. Processing: 4–12 weeks. Pathsala assists with DLI selection, SOP, and full application.',
    },
  ],
};

export default function CanadaScholarshipsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Scholarships in Canada for Nepali Students 2026',
        datePublished: '2026-04-01',
        dateModified: '2026-04-01',
        author: { '@type': 'Organization', name: 'Pathsala Education Consultancy', url: 'https://www.pathshalaeducation.edu.np' },
        publisher: { '@type': 'Organization', name: 'Pathsala Education Consultancy', logo: { '@type': 'ImageObject', url: 'https://www.pathshalaeducation.edu.np/assets/pathsala_01.jpeg' } },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pathshalaeducation.edu.np/' },
          { '@type': 'ListItem', position: 2, name: 'Scholarships', item: 'https://www.pathshalaeducation.edu.np/scholarships/' },
          { '@type': 'ListItem', position: 3, name: 'Canada Scholarships', item: 'https://www.pathshalaeducation.edu.np/scholarships/canada-for-nepali-students/' },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-blue-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-28 pb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-600" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#001F3F] font-medium">Home</Link>
            <ChevronRight className="inline mx-1.5 align-middle" size={14} />
            <Link href="/scholarships/" className="hover:text-[#001F3F] font-medium">Scholarships</Link>
            <ChevronRight className="inline mx-1.5 align-middle" size={14} />
            <span className="text-[#001F3F] font-semibold">Canada</span>
          </nav>
        </div>
      </section>

      <section className="pt-6 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 rounded-2xl overflow-hidden mb-10">
            <Image src="/assets/toronto.jpg" alt="Study in Canada" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white">Scholarships in Canada for Nepali Students 2026</h1>
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              Canada is a top destination for Nepali students with strong PR pathways and generous scholarships. From the prestigious <strong>Vanier CGS</strong> to university entrance awards, Canada offers excellent funding options. See our <Link href="/study-abroad/can/" className="text-blue-600 hover:underline">Canada study guide</Link> for complete details.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                { name: 'Vanier CGS', amount: 'CAD $50,000/year (PhD)', deadline: 'November annually' },
                { name: 'Lester B. Pearson (UofT)', amount: 'Full tuition + living', deadline: 'November annually' },
                { name: 'University Merit Awards', amount: 'CAD $2,000–$30,000', deadline: 'Varies by university' },
              ].map((s, i) => (
                <div key={i} className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                  <h3 className="font-bold text-[#001F3F] mb-2">{s.name}</h3>
                  <p className="text-sm text-gray-600 mb-1"><span className="font-semibold">Amount:</span> {s.amount}</p>
                  <p className="text-sm text-gray-600"><span className="font-semibold">Deadline:</span> {s.deadline}</p>
                </div>
              ))}
            </div>
            <h2 className="text-2xl font-bold text-[#001F3F] mb-6">Frequently Asked Questions</h2>
            <FAQAccordion faqs={pageData.faqs} />
            <div className="mt-10 p-6 bg-[#001F3F] rounded-2xl text-center">
              <h2 className="text-2xl font-bold text-white mb-3">Get Free Canada Scholarship Guidance</h2>
              <p className="text-blue-200 mb-5">Our QEAC-certified counsellors at Baneshwor, Kathmandu will help you find and apply for the right Canadian scholarship.</p>
              <Link href="/consultation/" className="inline-block px-8 py-3 rounded-xl font-bold text-[#001F3F]" style={{ background: 'linear-gradient(90deg,#FFB300,#FFC933)' }}>
                Book Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
