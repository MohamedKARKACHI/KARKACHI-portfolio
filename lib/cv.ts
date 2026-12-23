import { jsPDF } from "jspdf"
import type { translations } from "@/lib/translations"

const LEFT = 18
const RIGHT = 192
const BOTTOM = 286
const INK = "#181918"
const GREY = "#5c5d5b"
const RED = "#d11a2a"

// The CV is written from the texts of the site, in the language being read, so the two never disagree.
export function downloadCV(t: typeof translations.en) {
  const doc = new jsPDF()
  let y = 22

  const room = (height: number) => {
    if (y + height > BOTTOM) {
      doc.addPage()
      y = 20
    }
  }

  const write = (text: string, { size = 9, bold = false, color = INK, gap = 0, left = LEFT } = {}) => {
    const setStyle = () => doc.setFont("helvetica", bold ? "bold" : "normal").setFontSize(size).setTextColor(color)
    setStyle()
    for (const line of doc.splitTextToSize(text, RIGHT - left - 2)) {
      room(0)
      setStyle()
      doc.text(line, left, y)
      y += size * 0.48
    }
    y += gap
  }

  const heading = (text: string) => {
    room(30)
    y += 4
    write(text, { size: 12, bold: true, color: RED })
    doc.setDrawColor(RED).setLineWidth(0.3).line(LEFT, y - 3, RIGHT, y - 3)
    y += 3
  }

  const entry = (title: string, aside: string, description: string, subtitle?: string) => {
    room(20)
    doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(GREY).text(aside, RIGHT, y, { align: "right" })
    write(title, { size: 10.5, bold: true })
    if (subtitle) write(subtitle, { color: GREY })
    write(description)
    y += 3
  }

  // a name on the left, what it is on the right
  const row = (name: string, text: string) => {
    room(10)
    const top = y
    write(name, { bold: true })
    y = top
    write(text, { left: LEFT + 38, gap: 0.5 })
  }

  write("KARKACHI MOHAMED", { size: 22, bold: true })
  write(t.about.role, { size: 12, color: RED, gap: 1 })
  write("Marrakech  |  +212 619-176173  |  karkachimohamed045@gmail.com", { color: GREY })
  write("karkachimohamed.vercel.app  |  linkedin.com/in/mohamed-karkachi  |  github.com/MohamedKARKACHI", {
    color: GREY,
    gap: 3,
  })

  heading(t.nav.about)
  write(t.about.statement.join(" "), { gap: 3 })

  heading(t.nav.certifications)
  entry("Oracle Certified Professional, Java SE 17 Developer", "2025", t.certifications.oracle)

  heading(t.about.experienceTitle)
  for (const job of t.about.experience) {
    entry(job.title, job.period, job.description, job.company)
    for (const { title, points } of job.works ?? []) {
      room(14)
      write(title, { bold: true, color: RED, gap: 0.5 })
      for (const [name, detail] of points) row(name, detail)
      y += 2.5
    }
  }

  heading(t.about.projectsTitle)
  // the first group is the Altarys work, told with the job above
  for (const group of t.about.projectGroups.slice(1)) {
    for (const project of group.items) {
      entry(project.title, group.title, `${project.description} ${project.technologies.join(", ")}.`)
    }
  }

  heading(t.education.title)
  for (const item of t.education.items) entry(item.degree, item.period, `${item.school}, ${item.field}`)

  heading(t.about.skillsTitle)
  for (const { category, skills } of t.about.skillCategories) row(category, skills.join(", "))

  doc.save("Karkachi_Mohamed_CV.pdf")
}
