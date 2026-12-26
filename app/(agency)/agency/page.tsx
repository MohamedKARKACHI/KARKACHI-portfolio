import type { Metadata, Viewport } from "next"
import { Agency } from "@/components/agency"

const title = "MMK Digital Agency, Marrakech"
const description = "Sites web, applications, vidéo, photo et réseaux sociaux, à Marrakech."

export const metadata: Metadata = {
  metadataBase: new URL("https://mmk-agency.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  // on Android the offer to translate would cover the contact that the QR code opens
  other: { google: "notranslate" },
  openGraph: { title, description, url: "/", siteName: "MMK Digital Agency", locale: "fr_MA", type: "website" },
}

export const viewport: Viewport = { themeColor: "#070404" }

export default Agency
