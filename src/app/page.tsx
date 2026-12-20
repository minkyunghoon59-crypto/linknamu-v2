import { LinkCard } from "@/components/LinkCard";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function HomePage() {
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-md px-6 pb-12 pt-16">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <ProfileHeader profile={profile} />
      <nav aria-label="링크 목록" className="mt-9">
        <ul className="flex flex-col gap-8">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
