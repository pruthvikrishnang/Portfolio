"use client";

import { createContext, useContext, useState } from "react";
import { getRoleBySlug, type RoleProfile, type RoleSlug } from "@/data/roles";

interface RoleContextValue {
  activeRole: RoleProfile;
  setActiveRole: (role: RoleProfile) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({
  initialRoleSlug = "applied-ai",
  children,
}: {
  initialRoleSlug?: RoleSlug;
  children: React.ReactNode;
}) {
  const [activeRole, setActiveRole] = useState<RoleProfile>(() =>
    getRoleBySlug(initialRoleSlug)
  );

  return (
    <RoleContext.Provider value={{ activeRole, setActiveRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useActiveRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) {
    return {
      activeRole: getRoleBySlug("applied-ai"),
      setActiveRole: () => {},
    };
  }
  return ctx;
}
