import type { AppServices } from "../contracts";
import { runtimeConfig } from "../../core/config/runtimeConfig";
import { RoleAuthorizationService } from "../../core/auth/authorizationService";
import { FetchHttpClient } from "../../core/http/fetchHttpClient";
import { ConsoleLogger } from "../../core/observability/logger";
import { AppSocketGateway } from "../../core/websocket/socketGateway";
import { EnterpriseAuditService } from "../../modules/audit/auditService";
import { ApiSystemHealthService } from "../../modules/systemHealth/systemHealthService";

export const createAppServices = (): AppServices => {
  const logger = new ConsoleLogger();
  const httpClient = new FetchHttpClient();

  return {
    audit: new EnterpriseAuditService(logger),
    socket: new AppSocketGateway(logger),
    systemHealth: new ApiSystemHealthService(
      httpClient,
      runtimeConfig.healthEndpoint
    ),
    authorization: new RoleAuthorizationService()
  };
};
