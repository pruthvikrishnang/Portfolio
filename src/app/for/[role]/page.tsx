import type { Metadata } from "next";
import { ROLES, getRoleBySlug, type RoleSlug } from "@/data/roles";
import { SITE_CONFIG } from "@/data/site";
import { getPortfolioProjects } from "@/lib/github";
import { getGitHubContributions } from "@/lib/github-contributions";
import { PortfolioShell } from "@/components/PortfolioShell";

interface RolePageProps {
  params: Promise<{ role: string }>;
}

export function generateStaticParams(): { role: RoleSlug }[] {
  return ROLES.map((r) => ({ role: r.slug }));
}

export async function generateMetadata({
  params,
}: RolePageProps): Promise<Metadata> {
  const { role: slug } = await params;
  const role = getRoleBySlug(slug);
  const canonicalUrl = `${SITE_CONFIG.canonicalBaseUrl}/for/${role.slug}`;

  return {
    title: `${role.label} — ${SITE_CONFIG.name}`,
    description: `${role.headline} ${role.summary}`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${SITE_CONFIG.name} for ${role.label}`,
      description: role.headline,
      url: canonicalUrl,
      images: [
        {
          url: "/images/pruthvi-studio.jpg",
          width: 1024,
          height: 1024,
          alt: `${SITE_CONFIG.name} portrait`,
        },
      ],
    },
  };
}

export default async function RolePage({ params }: RolePageProps) {
  const { role: slug } = await params;
  const role = getRoleBySlug(slug);
  const [projects, contributions] = await Promise.all([
    getPortfolioProjects(),
    getGitHubContributions(),
  ]);

  return (
    <PortfolioShell
      projects={projects}
      contributions={contributions}
      initialRoleSlug={role.slug}
    />
  );
}
