/**
 * Site search index: each entry is searchable by title and keywords.
 */
export const searchIndex = [
  { title: "Home", href: "/", keywords: "home skyxperts uav club drones" },
  { title: "Team", href: "/team", keywords: "team members board subteam" },
  { title: "Vehicles", href: "/vehicles", keywords: "vehicles drones uav" },
  { title: "Sponsorships", href: "/sponsorships", keywords: "sponsors sponsorship proposal" },
  { title: "Contact Us", href: "/contact", keywords: "contact email team email" },
];

/**
 * @param {string} query
 * @returns {Array<{ title: string, href: string }>}
 */
export function searchSite(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return searchIndex.filter(
    (entry) =>
      entry.title.toLowerCase().includes(q) ||
      entry.keywords.toLowerCase().includes(q)
  );
}
