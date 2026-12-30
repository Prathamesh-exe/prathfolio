import { SITE_INFO } from "@/config/site"
import { getAllPosts } from "@/features/blog/data/posts"

const allPosts = getAllPosts()

const content = `# ${SITE_INFO.name}

> ${SITE_INFO.description}

- [About](${SITE_INFO.url}/about.md): A quick intro to my AI engineering work, stack, and how to connect.
- [Experience](${SITE_INFO.url}/experience.md): Highlights from my AI and software engineering roles.
- [Projects](${SITE_INFO.url}/projects.md): Selected AI agent, systems, and full-stack projects.
- [Awards](${SITE_INFO.url}/awards.md): My key awards and honors.
- [Certifications](${SITE_INFO.url}/certifications.md): Certifications and credentials I've earned.

## Blog

${allPosts.map((item) => `- [${item.metadata.title}](${SITE_INFO.url}/blog/${item.slug}.mdx): ${item.metadata.description}`).join("\n")}
`

export const dynamic = "force-static"

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  })
}
