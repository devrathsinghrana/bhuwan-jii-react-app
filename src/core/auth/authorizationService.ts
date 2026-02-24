import type { AuthorizationService } from "../../app/contracts";

const auditViewerRoles = new Set(["admin", "security"]);

export class RoleAuthorizationService implements AuthorizationService {
  canViewAudit(userRole: string): boolean {
    return auditViewerRoles.has(userRole);
  }
}
