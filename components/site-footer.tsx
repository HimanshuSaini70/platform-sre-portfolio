import { profile } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-contrast text-white/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-white/10 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} {profile.name}. Quiet production is the product.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a className="transition hover:text-white" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="transition hover:text-white" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="transition hover:text-white" href="#top">
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
