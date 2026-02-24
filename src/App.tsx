import { createAppServices } from "./app/bootstrap/createAppServices";
import type { AppServices } from "./app/contracts";
import { runtimeStatusLabels } from "./app/contracts";
import { useBootstrapStatus } from "./app/hooks/useBootstrapStatus";

const defaultServices = createAppServices();

interface AppProps {
  services?: AppServices;
  userRole?: string;
}

function App({ services = defaultServices, userRole = "admin" }: AppProps) {
  const status = useBootstrapStatus(services);
  const canViewAudit = services.authorization.canViewAudit(userRole);

  return (
    <main style={{ fontFamily: "Segoe UI, sans-serif", padding: "2rem" }}>
      <h1>MEGA Enterprise React System</h1>
      <p>Scalable architecture with explicit service boundaries is active.</p>
      <p>Runtime status: {runtimeStatusLabels[status]}</p>
      <p>
        RBAC check (`admin` vs `admin/security`):{" "}
        {canViewAudit ? "granted" : "denied"}
      </p>
    </main>
  );
}

export default App;
