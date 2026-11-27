'use client';

import { useSearchParams } from 'next/navigation';

export default function ThankYouBanner() {
  const searchParams = useSearchParams();
  if (searchParams?.get('submitted') !== '1') return null;
  return (
    <div className="mb-6 max-w-2xl mx-auto p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 font-medium text-center">
      Thank you! We&apos;ll contact you shortly.
    </div>
  );
}
