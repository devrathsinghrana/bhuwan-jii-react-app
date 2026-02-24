import type { SocketGateway } from "../../app/contracts";
import type { Logger } from "../observability/logger";

export class AppSocketGateway implements SocketGateway {
  constructor(private readonly logger: Logger) {}

  connect(): void {
    this.logger.info("Socket connected (placeholder)");
  }
}
