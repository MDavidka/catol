import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col w-full overflow-hidden bg-[#eeeeee] text-black">
      <Navbar />
      <Hero />
    </main>
  );
}
