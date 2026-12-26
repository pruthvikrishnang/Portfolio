import type { RoleSlug } from "@/data/roles";
import type { PortfolioProject } from "@/data/projects";
import type { ContributionCalendarData } from "@/lib/github-contributions";
import { getRoleBySlug } from "@/data/roles";
import { RoleProvider } from "@/components/RoleContext";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HireMeSignalBus } from "@/components/HireMeSignalBus";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { WhatIBuildSection } from "@/components/WhatIBuildSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { CommandPalette } from "@/components/CommandPalette";

interface PortfolioShellProps {
  projects: PortfolioProject[];
  contributions: ContributionCalendarData;
  initialRoleSlug?: RoleSlug;
}

export function PortfolioShell({
  projects,
  contributions,
  initialRoleSlug = "applied-ai",
}: PortfolioShellProps) {
  const initialRole = getRoleBySlug(initialRoleSlug);

  return (
    <RoleProvider initialRoleSlug={initialRole.slug}>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <HireMeSignalBus />
        <ProjectsSection
          projects={projects}
          contributions={contributions}
          highlightedRepoNames={initialRole.highlightedProjects}
        />
        <SkillsSection highlightedSkills={initialRole.highlightedSkills} />
        <WhatIBuildSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <CommandPalette />
    </RoleProvider>
  );
}
