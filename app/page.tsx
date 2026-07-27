import { HeroSection } from "@/components/hero-section";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black p-4 sm:p-8">
      <div className="w-full max-w-6xl">
        <HeroSection />
      </div>
    </main>
  );
}
