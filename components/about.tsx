"use client"

import { useEffect, useRef, useState } from "react"
import { Github, Linkedin } from "lucide-react"
import Image from "next/image"
import { CertificationHoverCard } from "./certification-hover-card"
import { ProjectCard } from "./project-card"
import { useLanguage } from "@/components/language-provider"

export function About() {
  const [isVisible, setIsVisible] = useState(true)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.01 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const certifications = [
    {
      title: "Java SE 17 Developer (1Z0-829)",
      provider: "Oracle",
      date: "Nov. 2025",
      verifyUrl: "#oracle-java-cert",
      previewUrl: "/oracle-certificate.jpg",
    },
    {
      title: "COCIA",
      provider: "Conference",
      date: "Apr. 2025",
      verifyUrl: "#",
      previewUrl: "/business-conference.png",
    },
    {
      title: "EMSISTE INNOV",
      provider: "Conference",
      date: "May 2025",
      verifyUrl: "#",
      previewUrl: "/business-conference.png",
    },
    {
      title: "AISEC",
      provider: "Conference",
      date: "May 2025",
      verifyUrl: "#",
      previewUrl: "/business-conference.png",
    },
  ]

  return (
    <section ref={sectionRef} id="about" className="relative py-24 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 items-start">
          <div className="flex flex-col gap-12 md:sticky md:top-28">
            {/* Sidebar navigation */}
            <nav
              className={`flex flex-col gap-6 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <div className="space-y-3">
                {[
                  { href: "#experience", label: t.nav.experience },
                  { href: "#projects", label: t.nav.projects },
                  { href: "#skills", label: t.nav.skills },
                  { href: "#certifications", label: t.about.certificationsTitle },
                  { href: "#coursera", label: t.about.courseraTitle },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>

            {/* Profile image - desktop only */}
            <div
              className={`hidden md:block relative w-48 h-48 rounded-xl overflow-hidden bg-card border-2 border-border transition-all duration-1000 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <Image
                src="/images/design-mode/profile_image.png"
                alt="Mohamed Karkachi"
                width={200}
                height={200}
                className="w-full h-full object-cover"
                priority
              />
            </div>

            {/* Social links */}
            <div
              className={`flex flex-col gap-3 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <a
                href="https://github.com/MohamedKARKACHI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/mohamed-karkachi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-12">
            {/* Hero section */}
            <div
              className={`transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Mohamed Karkachi</h2>
              <p className="text-lg text-accent font-medium mb-4">{t.about.role}</p>
            </div>

            {/* Bio paragraphs */}
            <div
              className={`space-y-6 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <p className="text-lg leading-relaxed text-foreground/90">{t.about.description}</p>
            </div>

            {/* Experience section */}
            <div
              id="experience"
              className={`space-y-6 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <h3 className="text-3xl font-bold text-foreground">{t.about.experienceTitle}</h3>
              <div className="space-y-4">
                {t.about.experience.map((exp, index) => (
                  <div key={index} className="pb-4 border-b border-border last:border-b-0">
                    <div className="flex flex-col-reverse sm:flex-row items-start sm:justify-between gap-x-4 mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground">{exp.title}</h4>
                        <p className="text-sm text-accent">{exp.company}</p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{exp.period}</span>
                    </div>
                    <p className="text-sm text-foreground/80">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Projects section */}
            <div
              id="projects"
              className={`space-y-6 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "500ms" }}
            >
              <h3 className="text-3xl font-bold text-foreground">{t.about.projectsTitle}</h3>
              {t.about.projectGroups.map((group) => (
                <div key={group.title} className="space-y-4 pt-2">
                  <h4 className="text-lg font-semibold text-foreground">{group.title}</h4>
                  <div className="grid md:grid-cols-2 gap-5">
                    {group.items.map((project, index) => (
                      <ProjectCard
                        key={project.title}
                        project={project}
                        // an odd group opens on a wide card, so the grid never ends on a hole
                        wide={index === 0 && group.items.length % 2 === 1}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Skills section */}
            <div
              id="skills"
              className={`space-y-8 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "600ms" }}
            >
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-2">{t.about.skillsTitle}</h3>
                <p className="text-muted-foreground">{t.about.skillsSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {t.about.skillCategories.map((cat) => (
                  <div key={cat.category} className="p-5 bg-card border border-border rounded-xl">
                    <h4 className="font-semibold text-foreground mb-2">{cat.category}</h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">{cat.skills.join(", ")}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Conferences Section */}
            <div
              id="certifications"
              className={`space-y-8 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "700ms" }}
            >
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-2">{t.about.certificationsTitle}</h3>
                <p className="text-muted-foreground">{t.about.certificationsSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {certifications.map((cert, index) => (
                  <CertificationHoverCard
                    key={index}
                    previewUrl={cert.previewUrl}
                    title={cert.title}
                    imageWidth={140}
                    imageHeight={160}
                  >
                    <div className="p-5 bg-card border border-border rounded-xl h-full flex flex-col justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground">{cert.title}</h4>
                        <p className="text-sm text-muted-foreground">{cert.provider}</p>
                      </div>
                      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{cert.date}</span>
                        {cert.verifyUrl !== "#" && (
                          <a href={cert.verifyUrl} className="text-xs font-medium text-accent hover:underline">
                            View Certificate
                          </a>
                        )}
                      </div>
                    </div>
                  </CertificationHoverCard>
                ))}
              </div>
            </div>

            {/* Coursera Certifications Section */}
            <div
              id="coursera"
              className={`space-y-8 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "800ms" }}
            >
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-2">{t.about.courseraTitle}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "React Basics",
                    provider: "Meta",
                    date: "Nov 13, 2024",
                    link: "https://coursera.org/verify/32U4KLJGLAG4",
                    image: "/meta-react-basics-certificate.png",
                  },
                  {
                    title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
                    provider: "IBM",
                    date: "Mar 5, 2025",
                    link: "https://coursera.org/verify/6WGO2LVQSGE8",
                    image: "/ibm-containers-kubernetes-certificate.png",
                  },
                  {
                    title: "Introduction to Cloud Computing",
                    provider: "IBM",
                    date: "Apr 23, 2025",
                    link: "https://coursera.org/verify/MBRRN2I6W975",
                    image: "/ibm-cloud-computing-certificate.png",
                  },
                  {
                    title: "The Unix Workbench",
                    provider: "Johns Hopkins University",
                    date: "Apr 19, 2024",
                    link: "https://coursera.org/verify/99NUMYVKLS2Q",
                    image: "/johns-hopkins-unix-workbench-certificate.png",
                  },
                  {
                    title: "Introduction to Java and Object-Oriented Programming",
                    provider: "University of Pennsylvania",
                    date: "Nov 12, 2024",
                    link: "https://coursera.org/verify/GQPRQ5X5R3KI",
                    image: "/penn-java-oop-certificate.png",
                  },
                  {
                    title: "Introduction à la programmation orientée objet (en C++)",
                    provider: "École Polytechnique Fédérale de Lausanne",
                    date: "Dec 12, 2023",
                    link: "https://coursera.org/verify/H5JUWL8KLL3",
                    image: "/epfl-cpp-programming-certificate.png",
                  },
                  {
                    title: "Advanced Styling with Responsive Design",
                    provider: "University of Michigan",
                    date: "Nov 24, 2023",
                    link: "https://coursera.org/verify/FQAW8PKWRB9K",
                    image: "/michigan-responsive-design-certificate.png",
                  },
                  {
                    title: "Web Design for Everybody Capstone",
                    provider: "University of Michigan",
                    date: "Dec 8, 2023",
                    link: "https://coursera.org/verify/LBV2EM5R4ZA7",
                    image: "/michigan-web-design-capstone-certificate.png",
                  },
                  {
                    title: "Interactivity with JavaScript",
                    provider: "University of Michigan",
                    date: "Nov 10, 2023",
                    link: "https://coursera.org/verify/R59BMLRNJK3P",
                    image: "/michigan-javascript-interactivity-certificate.png",
                  },
                  {
                    title: "Software Engineering: Software Design and Project Management",
                    provider: "The Hong Kong University of Science and Technology",
                    date: "May 6, 2024",
                    link: "https://coursera.org/verify/V8FYH3EU2GLD",
                    image: "/hkust-software-engineering-certificate.png",
                  },
                ].map((cert, index) => (
                  <a
                    key={index}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-5 bg-card border border-border rounded-xl hover:border-accent hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between w-full"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h4 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                            {cert.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">{cert.provider}</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{cert.date}</span>
                      <span className="text-xs font-medium text-accent group-hover:underline flex items-center gap-1">
                        View Certificate
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Oracle Java Certification Section */}
            <div
              id="oracle-java-cert"
              className={`space-y-8 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "900ms" }}
            >
              <div></div>

              <div className="flex flex-col items-center gap-8 bg-card border border-border rounded-xl p-8">
                {/* Certificate Image */}
                <div className="w-full max-w-3xl">
                  <div className="rounded-xl overflow-hidden shadow-2xl border border-muted hover:shadow-lg transition-shadow">
                    <img
                      src="/images/screenshot-202025-11-21-20at-2004.png"
                      alt="Oracle Certified Professional: Java SE 17 Developer Certificate"
                      className="w-full h-auto"
                    />
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="text-center space-y-4 w-full">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">Oracle Certified Professional</h2>
                  <p className="text-xl font-semibold text-accent">Java SE 17 Developer</p>

                  <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 pt-4">
                    <div>
                      <span className="text-muted-foreground font-semibold">Credential ID:</span>
                      <p className="text-foreground font-mono tracking-wide">103114613OCPJSE17</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground font-semibold">Date Earned:</span>
                      <p className="text-foreground">November 07, 2025</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
