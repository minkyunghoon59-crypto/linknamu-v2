import Image from "next/image";
import type { Profile } from "@/data/profile";

interface ProfileHeaderProps {
  profile: Profile;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {profile.imageSrc ? (
        <Image
          src={profile.imageSrc}
          alt={`${profile.name} 프로필 사진`}
          width={120}
          height={120}
          preload
          className="h-[120px] w-[120px] rounded-full border-4 border-white/90 object-cover shadow-avatar dark:border-white/20 dark:shadow-avatar-dark"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-[120px] w-[120px] items-center justify-center rounded-full border-4 border-white/90 bg-emerald-800 text-4xl font-bold text-white shadow-avatar dark:border-white/20 dark:bg-emerald-300 dark:text-emerald-950 dark:shadow-avatar-dark"
        >
          {Array.from(profile.name)[0]}
        </div>
      )}
      <h1 className="mt-7 text-[1.75rem] font-bold leading-tight tracking-tight">{profile.name}</h1>
      <p className="mt-3 text-balance text-[0.9375rem] leading-relaxed text-stone-600 dark:text-orange-100/75">{profile.bio}</p>
    </header>
  );
}
