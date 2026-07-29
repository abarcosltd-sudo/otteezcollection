import { Suspense } from 'react';
import { SearchClient } from './SearchClient';

export const metadata = {
  title: 'Search',
  description: 'Search the Otteez Collections catalogue.',
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="shell py-14">
          <div className="skeleton mb-6 h-10 w-72 rounded" />
          <div className="skeleton h-16 max-w-2xl rounded-pill" />
        </div>
      }
    >
      <SearchClient />
    </Suspense>
  );
}
