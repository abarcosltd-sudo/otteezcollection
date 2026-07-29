import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="shell flex flex-col items-center py-28 text-center lg:py-40">
      <p className="font-display text-[7rem] leading-none text-terracotta-200 lg:text-[10rem]">404</p>
      <h1 className="mt-4 font-display text-headline text-ink-900">Page not found</h1>
      <p className="mt-4 max-w-md text-lg text-ink-600">
        The page you&apos;re looking for doesn&apos;t exist or has moved. The catalogue is still
        right where you left it.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" size="lg">
          Back to home
        </ButtonLink>
        <ButtonLink href="/catalogue" size="lg" variant="outline">
          Browse the shop
        </ButtonLink>
      </div>
    </div>
  );
}
