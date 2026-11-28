import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Events & Workshops | Pathshala Education Consultancy Nepal',
  description: 'Study abroad events in Nepal by Pathshala Education Consultancy (Pathsala Foundation): Australia info sessions, visa workshops & university fairs in Baneshwor, Kathmandu.',
  keywords: 'pathshala education, pathshala consultancy, study abroad events nepal, visa workshop kathmandu, university info session, pathsala events',
  alternates: {
    canonical: 'https://www.pathshalaeducation.edu.np/events/',
  },
  openGraph: {
    title: 'Events & Workshops | Pathshala Education Consultancy',
    description: 'Info sessions, visa workshops, study abroad fairs. Kathmandu, Baneshwor.',
    url: 'https://www.pathshalaeducation.edu.np/events/',
  },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
