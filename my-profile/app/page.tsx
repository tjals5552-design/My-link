import ProfileCard from "./components/ProfileCard";

export const unstable_instant = { prefetch: "static", unstable_disableValidation: true };

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 overflow-hidden font-sans transition-colors duration-500">
      
      {/* Dynamic Background Blurs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-200 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-60 animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-purple-200 dark:bg-purple-900/20 rounded-full blur-3xl opacity-60 animate-pulse pointer-events-none" />

      {/* Main Profile Card Component */}
      <ProfileCard />

      {/* Footer Info */}
      <footer className="mt-8 text-xs text-zinc-400 dark:text-zinc-600">
        © 2026 정서민. All rights reserved.
      </footer>
    </div>
  );
}
