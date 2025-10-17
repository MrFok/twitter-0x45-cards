import ProfileCard from "@/components/ProfileCard";
import { profiles } from "@/lib/profiles";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 pt-24 sm:px-10 lg:px-12">
        <header className="max-w-3xl space-y-4 text-center sm:text-left">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Favorite Twitter Creators
          </h1>
          <p className="text-base text-slate-300 sm:text-lg">
            Discover hand-picked profiles from the Twitter community. Each card
            highlights the creator’s banner, profile photo, and handle while the
            responsive grid keeps things looking sharp on any device.
          </p>
        </header>

        <section className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {profiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}
        </section>
      </div>
    </main>
  );
}
