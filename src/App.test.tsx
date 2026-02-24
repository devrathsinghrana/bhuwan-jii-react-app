import { describe, expect, it, vi } from "vitest";
import type { AppServices } from "./app/contracts";

const useBootstrapStatusMock = vi.hoisted(() => vi.fn());

vi.mock("./app/hooks/useBootstrapStatus", () => ({
  useBootstrapStatus: useBootstrapStatusMock
}));

import App from "./App";

const buildServices = (canViewAudit: boolean): AppServices => ({
  audit: { record: vi.fn() },
  socket: { connect: vi.fn() },
  systemHealth: { isApiHealthy: vi.fn() },
  authorization: { canViewAudit: vi.fn(() => canViewAudit) }
});

describe("App", () => {
  it.each([
    ["apiHealthy", true, "API layer healthy", "granted"],
    ["apiUnavailable", false, "API layer unavailable", "denied"],
    ["initializing", true, "Initializing...", "granted"]
  ])(
    "renders %s state with clear auth intent",
    (status, isAllowed, expectedStatusLabel, expectedAccess) => {
      useBootstrapStatusMock.mockReturnValue(status);
      const services = buildServices(isAllowed);

      const view = JSON.stringify(App({ services, userRole: "admin" }));

      expect(view).toContain(expectedStatusLabel);
      expect(view).toContain(expectedAccess);
      expect(services.authorization.canViewAudit).toHaveBeenCalledWith("admin");
    }
  );
});
