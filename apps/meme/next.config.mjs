import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@poco.love/components"],
  skipTrailingSlashRedirect: true,
  trailingSlash: false,
  async rewrites() {
    return [
      {
        source: "/udn",
        destination: "/udn.html",
      },
      {
        source: "/drop-twitch/:path*",
        destination: "https://eeenbnb.github.io/drop-twitch/:path*",
      },
    ];
  },
};

export default nextConfig;

// `next dev` で Cloudflare のバインディングを使えるようにする
if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev();
}
