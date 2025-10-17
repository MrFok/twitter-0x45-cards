import Image from "next/image";
import { TwitterProfile } from "@/lib/profiles";

interface ProfileCardProps {
  profile: TwitterProfile;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-slate-700/60 dark:bg-slate-900/80">
      <div className="relative h-32 w-full bg-gradient-to-r from-sky-500/70 to-indigo-500/70">
        <Image
          src={profile.bannerImage}
          alt={`${profile.displayName}'s banner`}
          fill
          priority={false}
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
      </div>

      <div className="relative px-6 pb-6">
        <div className="relative -mt-14 h-28 w-28">
          <div className="absolute inset-0 rounded-full border-4 border-white bg-slate-200 shadow-lg dark:border-slate-900">
            <Image
              src={profile.profileImage}
              alt={`${profile.displayName}'s profile picture`}
              fill
              className="rounded-full object-cover"
              sizes="112px"
            />
          </div>
        </div>

        <div className="mt-6 space-y-1">
          <h2 className="text-xl font-semibold text-slate-900 transition-colors group-hover:text-slate-700 dark:text-white dark:group-hover:text-slate-200">
            {profile.displayName}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            @{profile.username}
          </p>
        </div>

        <a
          href={`https://twitter.com/${profile.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          View profile
          <span aria-hidden>↗</span>
        </a>
      </div>
    </article>
  );
}
