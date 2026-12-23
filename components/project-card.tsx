import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import type { Project } from "@/lib/translations"

export function ProjectCard({ project, wide }: { project: Project; wide?: boolean }) {
  const { t } = useLanguage()
  const links = [
    { label: t.about.website, href: project.website },
    { label: "App Store", href: project.appStore },
    { label: t.about.code, href: project.code },
  ].filter((link) => link.href)

  return (
    <article
      className={`relative flex flex-col overflow-hidden bg-card border border-border rounded-xl ${
        links.length ? "hover:border-accent transition-colors" : ""
      } ${wide ? "md:col-span-2 lg:flex-row" : ""}`}
    >
      {project.image && (
        <Image
          src={project.image}
          alt=""
          width={1200}
          height={750}
          className={`w-full aspect-[8/5] object-cover object-top ${wide ? "lg:w-[56%] lg:h-full" : ""}`}
        />
      )}
      <div className="flex flex-col flex-1 p-5">
        <h5 className="text-lg font-semibold text-foreground">{project.title}</h5>
        <p className="text-sm leading-relaxed text-foreground/80 mt-2">{project.description}</p>
        <p className="text-xs leading-relaxed text-muted-foreground mt-3">{project.technologies.join(", ")}</p>
        {links.length > 0 && (
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-auto pt-4">
            {links.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}, ${link.label}`}
                // the first link also covers the card, so the picture opens the project
                className={`inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline underline-offset-4 ${
                  i === 0 ? "after:absolute after:inset-0" : "relative z-10"
                }`}
              >
                {link.label}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
