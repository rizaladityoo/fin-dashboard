import { getServerSession } from "better-auth/node";

// Define user roles
export type UserRole = "admin" | "finance" | "auditor";

// Check if user has a specific role
export async function hasRole(request: Request, role: UserRole): Promise<boolean> {
  const session = await getServerSession(request);
  if (!session) return false;
  
  return session.user.role === role;
}

// Check if user has any of the specified roles
export async function hasAnyRole(request: Request, roles: UserRole[]): Promise<boolean> {
  const session = await getServerSession(request);
  if (!session) return false;
  
  return roles.includes(session.user.role as UserRole);
}

// Check if user is admin
export async function isAdmin(request: Request): Promise<boolean> {
  return hasRole(request, "admin");
}

// Check if user can manage finances
export async function canManageFinances(request: Request): Promise<boolean> {
  return hasAnyRole(request, ["admin", "finance"]);
}

// Check if user is auditor
export async function isAuditor(request: Request): Promise<boolean> {
  return hasRole(request, "auditor");
}

// Middleware for role-based access control
export async function requireRole(request: Request, roles: UserRole[]): Promise<boolean> {
  return hasAnyRole(request, roles);
}