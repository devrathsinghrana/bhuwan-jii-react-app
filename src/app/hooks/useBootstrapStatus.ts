import { useEffect, useState } from "react";
import type { AppServices, RuntimeStatus } from "../contracts";

export const useBootstrapStatus = (services: AppServices): RuntimeStatus => {
  const [status, setStatus] = useState<RuntimeStatus>("initializing");

  useEffect(() => {
    services.socket.connect();
    services.audit.record("app_bootstrapped");

    services.systemHealth
      .isApiHealthy()
      .then((isHealthy) =>
        setStatus(isHealthy ? "apiHealthy" : "apiUnavailable")
      );
  }, [services]);

  return status;
};
