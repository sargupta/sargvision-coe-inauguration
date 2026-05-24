/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Static export — produces ./out, deployable to any static host
  // (Cloudflare Pages, Vercel, Netlify, GitHub Pages, R2, S3+CloudFront).
  // The site uses no API routes or server actions today; the RSVP form
  // opens the user's mail client. If/when we add an API, switch back to
  // standalone or remove `output` to enable SSR.
  output: 'export',

  // next/image needs unoptimized=true under static export.
  images: { unoptimized: true },

  // Cloudflare Pages serves at the root, so basePath stays empty.
  // basePath: '',

  // Append trailing slashes so CF Pages serves /press/ correctly
  // and our anchor links + pretty URLs work uniformly.
  trailingSlash: true,
};

export default nextConfig;
