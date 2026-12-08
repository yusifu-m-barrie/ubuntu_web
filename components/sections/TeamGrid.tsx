import type { TeamMember } from "@/types/content";
import { Linkedin } from "lucide-react";
import Image from "next/image";

type SocialPlatform = "LinkedIn" | "Facebook" | "X";

type TeamSocialLink = {
  platform: SocialPlatform;
  href: string;
};

function SocialIcon({ platform, iconOnly }: { platform: SocialPlatform; iconOnly: boolean }) {
  if (platform === "LinkedIn") {
    return (
      <Linkedin
        className={iconOnly ? "h-5 w-5 text-[#0A66C2]" : "h-3.5 w-3.5 text-white"}
        aria-hidden
      />
    );
  }

  if (platform === "Facebook") {
    return (
      <span className={`text-xl font-bold leading-none ${iconOnly ? "text-[#1877F2]" : "text-white"}`} aria-hidden>
        f
      </span>
    );
  }

  return (
    <svg className={`h-4 w-4 ${iconOnly ? "text-black" : "text-white"}`} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 4l14 16M19 4L5 20" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

function SocialButtons({
  links,
  name,
  iconOnly = false,
}: {
  links: TeamSocialLink[];
  name: string;
  iconOnly?: boolean;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {links.map(({ platform, href }) => {
        const buttonStyle = iconOnly
          ? "inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-navy/10 transition hover:scale-110 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          : "inline-flex items-center gap-2 rounded-full bg-[#0A66C2] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#004182] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A66C2]";

        return (
          <a
            key={platform}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on ${platform}`}
            title={iconOnly ? `${name} on ${platform}` : undefined}
            className={buttonStyle}
          >
            <SocialIcon platform={platform} iconOnly={iconOnly} />
            {!iconOnly ? platform : null}
          </a>
        );
      })}
    </div>
  );
}

export function TeamGrid({ team }: { team: TeamMember[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {team.map((member, index) => {
        const logoPhoto = member.photo.includes("preving");
        const socialLinks: TeamSocialLink[] = [
          member.linkedin ? { platform: "LinkedIn", href: member.linkedin } : null,
          member.facebook ? { platform: "Facebook", href: member.facebook } : null,
          member.twitter ? { platform: "X", href: member.twitter } : null,
        ].filter((link): link is TeamSocialLink => link !== null);
        const linkedinLinks = socialLinks.filter((link) => link.platform === "LinkedIn");

        return (
          <li key={member.name} className="group reveal-in" style={{ animationDelay: `${Math.min(index, 12) * 70}ms` }}>
            <article className="hover-glow h-full overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`transition duration-700 group-hover:scale-110 ${
                    logoPhoto ? "object-contain bg-white p-8" : "object-cover object-top"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/0 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                {socialLinks.length > 0 ? (
                  <div className="absolute inset-x-0 bottom-3 translate-y-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <SocialButtons links={socialLinks} name={member.name} iconOnly />
                  </div>
                ) : null}
              </div>
              <div className="px-4 py-5 text-center">
                <h3 className="font-semibold text-navy">{member.name}</h3>
                <p className="mt-1 text-sm text-muted">{member.role}</p>
                {linkedinLinks.length > 0 ? (
                  <div className="mt-4">
                    <SocialButtons links={linkedinLinks} name={member.name} />
                  </div>
                ) : null}
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
