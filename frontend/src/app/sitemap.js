export default function sitemap() {
  const baseUrl = "https://www.outproindia.com";
  const routes = ["", "/about", "/services", "/portfolio", "/testimonials", "/contact"];
  const now = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now
  }));
}
