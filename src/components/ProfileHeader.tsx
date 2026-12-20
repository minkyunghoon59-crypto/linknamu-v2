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
          width={104}
          height={104}
          preload
          className="h-[104px] w-[104px] rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-[104px] w-[104px] items-center justify-center rounded-full bg-emerald-800 text-4xl font-bold text-white dark:bg-emerald-300 dark:text-emerald-950"
        >
          {Array.from(profile.name)[0]}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-4 text-stone-600 dark:text-stone-300">{profile.bio}</p>
    </header>
  );
}
