import { About } from "@/features/portfolio/components/about"
import { Certifications } from "@/features/portfolio/components/certifications"
import { ContactMe } from "@/features/portfolio/components/contact-me"
import { Experiences } from "@/features/portfolio/components/experiences"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { Overview } from "@/features/portfolio/components/overview"
import { ProfileCover } from "@/features/portfolio/components/profile-cover"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import { SocialLinks } from "@/features/portfolio/components/social-links"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { USER } from "@/features/portfolio/data/user"

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            dateCreated: new Date(USER.dateCreated).toISOString(),
            dateModified: new Date().toISOString(),
            mainEntity: {
              "@type": "Person",
              name: USER.displayName,
              identifier: USER.username,
              image: USER.avatar,
            },
          }).replace(/</g, "\\u003c"),
        }}
      />

      <div className="content-surface mx-auto pb-8 md:max-w-3xl *:[[id]]:scroll-mt-22">
        <ProfileCover />
        <ProfileHeader />
        <Overview />
        <SocialLinks />
        <About />
        <TechStack />
        <GitHubContributions />
        <Experiences />
        <Projects />
        <Certifications />
        <ContactMe />
      </div>
    </>
  )
}
