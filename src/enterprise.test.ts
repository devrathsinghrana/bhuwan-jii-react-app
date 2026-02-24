import { describe, expect, it, vi } from "vitest";
import { runtimeConfig } from "./core/config/runtimeConfig";
import { FetchHttpClient } from "./core/http/fetchHttpClient";
import { ConsoleLogger } from "./core/observability/logger";
import { RoleAuthorizationService } from "./core/auth/authorizationService";
import { AppSocketGateway } from "./core/websocket/socketGateway";
import { EnterpriseAuditService } from "./modules/audit/auditService";
import { ApiSystemHealthService } from "./modules/systemHealth/systemHealthService";
import { createAppServices } from "./app/bootstrap/createAppServices";

describe("enterprise service layer", () => {
  it("fetch client returns parsed JSON", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue({ json: vi.fn().mockResolvedValue({ ok: true }) });
    vi.stubGlobal("fetch", fetchMock);

    const client = new FetchHttpClient();
    await expect(client.getJson("https://example.com")).resolves.toEqual({
      ok: true
    });
  });

  it.each([
    ["admin", true],
    ["security", true],
    ["viewer", false]
  ])("authorization policy for %s", (role, expected) => {
    expect(new RoleAuthorizationService().canViewAudit(role)).toBe(expected);
  });

  it("audit and socket gateways log with explicit messages", () => {
    const info = vi.fn();
    const logger = { info };

    new AppSocketGateway(logger).connect();
    new EnterpriseAuditService(logger).record("boot", { source: "app" });

    expect(info).toHaveBeenNthCalledWith(1, "Socket connected (placeholder)");
    expect(info).toHaveBeenNthCalledWith(2, "AUDIT", {
      action: "boot",
      source: "app"
    });
  });

  it("console logger writes with and without context", () => {
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);
    const logger = new ConsoleLogger();

    logger.info("message");
    logger.info("message_with_context", { scope: "test" });

    expect(logSpy).toHaveBeenNthCalledWith(1, "message");
    expect(logSpy).toHaveBeenNthCalledWith(2, "message_with_context", {
      scope: "test"
    });
    logSpy.mockRestore();
  });

  it.each([true, false])(
    "system health maps dependency result to %s",
    async (expectedHealthy) => {
      const getJson = expectedHealthy
        ? vi.fn().mockResolvedValue({})
        : vi.fn().mockRejectedValue(new Error("down"));
      const service = new ApiSystemHealthService(
        { getJson },
        runtimeConfig.healthEndpoint
      );

      await expect(service.isApiHealthy()).resolves.toBe(expectedHealthy);
      expect(getJson).toHaveBeenCalledWith(runtimeConfig.healthEndpoint);
    }
  );

  it("composition root returns all enterprise services", () => {
    const logSpy = vi
      .spyOn(ConsoleLogger.prototype, "info")
      .mockImplementation(() => undefined);
    const services = createAppServices();

    expect(services.authorization.canViewAudit("admin")).toBe(true);
    services.socket.connect();
    services.audit.record("composition_check");

    expect(logSpy).toHaveBeenCalledWith("Socket connected (placeholder)");
    expect(logSpy).toHaveBeenCalledWith("AUDIT", {
      action: "composition_check"
    });

    logSpy.mockRestore();
  });
});
