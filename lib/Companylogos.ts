export function getCompanyLogo(company: string): string {
  const cleanName = company.toLowerCase().trim().replace(/\s+/g, "");

  const aliases: Record<string, string> = {
    insta: "instagram",
    fb: "facebook",
    meta: "meta",
  };

  const slug = aliases[cleanName] || cleanName;

   return `https://cdn.simpleicons.org/${slug}`;;
}