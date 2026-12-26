/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  headers: async () => [
    {
      source: "/mmk.vcf",
      headers: [
        { key: "Content-Type", value: "text/vcard; charset=utf-8" },
        // inline: an iPhone shows the contact by itself instead of asking where to keep a file
        { key: "Content-Disposition", value: 'inline; filename="MMK Digital Agency.vcf"' },
      ],
    },
  ],
  rewrites: async () => ({
    beforeFiles: [
      // the agency has an address of its own, on the same site
      { source: "/", has: [{ type: "host", value: "mmk-agency.vercel.app" }], destination: "/agency" },
      // the QR code of the business card, whose address is in capitals
      { source: "/c", destination: "/agency" },
      { source: "/C", destination: "/agency" },
    ],
  }),
}

export default nextConfig
