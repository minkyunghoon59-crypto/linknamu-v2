import { LinkList } from "@/components/LinkList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function HomePage() {
  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-7 py-20">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <ProfileHeader profile={profile} />
      <nav aria-label="링크 목록" className="mt-12">
        <LinkList links={links} />
      </nav>
    </main>
  );
}
