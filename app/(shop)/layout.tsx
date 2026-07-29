import { TopBar } from '@/components/navigation/TopBar';
import { BottomTabBar } from '@/components/navigation/BottomTabBar';

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <main className="flex-1 overflow-y-auto pb-4">{children}</main>
      <BottomTabBar />
    </>
  );
}
