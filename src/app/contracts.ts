export type RuntimeStatus = "initializing" | "apiHealthy" | "apiUnavailable";

export const runtimeStatusLabels: Record<RuntimeStatus, string> = {
  initializing: "Initializing...",
  apiHealthy: "API layer healthy",
  apiUnavailable: "API layer unavailable"
};

export interface AuditService {
  record(action: string, details?: Record<string, string>): void;
}

export interface SocketGateway {
  connect(): void;
}

export interface SystemHealthService {
  isApiHealthy(): Promise<boolean>;
}

export interface AuthorizationService {
  canViewAudit(userRole: string): boolean;
}

export interface AppServices {
  audit: AuditService;
  socket: SocketGateway;
  systemHealth: SystemHealthService;
  authorization: AuthorizationService;
}
