import type { AuditService } from "../../app/contracts";
import type { Logger } from "../../core/observability/logger";

export class EnterpriseAuditService implements AuditService {
  constructor(private readonly logger: Logger) {}

  record(action: string, details?: Record<string, string>): void {
    this.logger.info("AUDIT", { action, ...details });
  }
}
