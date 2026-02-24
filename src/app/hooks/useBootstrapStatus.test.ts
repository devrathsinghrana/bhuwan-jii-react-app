import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AppServices } from "../contracts";

const { useEffectMock, useStateMock, setStatusMock } = vi.hoisted(() => ({
  useEffectMock: vi.fn(),
  useStateMock: vi.fn(),
  setStatusMock: vi.fn()
}));

vi.mock("react", async () => {
  const actual = await vi.importActual<typeof import("react")>("react");
  return {
    ...actual,
    useEffect: useEffectMock,
    useState: useStateMock
  };
});

import { useBootstrapStatus } from "./useBootstrapStatus";

describe("useBootstrapStatus", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useStateMock.mockReturnValue(["initializing", setStatusMock]);
    useEffectMock.mockImplementation((effect: () => void) => effect());
  });

  it.each([
    [true, "apiHealthy"],
    [false, "apiUnavailable"]
  ])("maps API health %s to %s", async (isHealthy, expectedStatus) => {
    const services: AppServices = {
      audit: { record: vi.fn() },
      socket: { connect: vi.fn() },
      authorization: { canViewAudit: vi.fn() },
      systemHealth: { isApiHealthy: vi.fn().mockResolvedValue(isHealthy) }
    };

    const status = useBootstrapStatus(services);
    await Promise.resolve();

    expect(status).toBe("initializing");
    expect(services.socket.connect).toHaveBeenCalledTimes(1);
    expect(services.audit.record).toHaveBeenCalledWith("app_bootstrapped");
    expect(setStatusMock).toHaveBeenCalledWith(expectedStatus);
  });
});
