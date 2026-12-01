/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Admin testimonial uploads include a photograph of up to 2 MB.
    serverActions: { bodySizeLimit: "3mb" },
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Permanent redirects from the previous website's URLs so search engines
  // replace old listings with the current pages instead of showing stale ones.
  async redirects() {
    const moved = {
      "/nda": "/courses/nda",
      "/nda-course": "/courses/nda",
      "/cds": "/courses/cds",
      "/cds-course": "/courses/cds",
      "/ssb": "/courses/ssb",
      "/ssb-course": "/courses/ssb",
      "/cscs": "/courses/cscs-preparation",
      "/cscs-course": "/courses/cscs-preparation",
      "/cscs-eaam": "/courses/cscs-preparation",
      "/cscs-eaam-course": "/courses/cscs-preparation",
      "/courses/cscs": "/courses/cscs-preparation",
      "/services": "/sports",
      "/services/sports-performance": "/sports",
      "/sports-performance": "/sports",
      "/services/professional-education": "/solutions/education",
      "/professional-education": "/solutions/education",
      "/services/defence-preparation": "/defence",
      "/defence-preparation": "/defence",
      "/about-us": "/about",
      "/contact-us": "/contact",
    };
    return [
      ...Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true })),
      // Draft project pages were removed; send any old links to Solutions.
      { source: "/projects", destination: "/solutions", permanent: true },
      { source: "/projects/:slug", destination: "/solutions", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
