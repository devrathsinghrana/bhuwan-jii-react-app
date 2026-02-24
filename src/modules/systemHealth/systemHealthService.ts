import type { SystemHealthService } from "../../app/contracts";
import type { HttpClient } from "../../core/http/fetchHttpClient";

export class ApiSystemHealthService implements SystemHealthService {
  constructor(
    private readonly httpClient: HttpClient,
    private readonly healthEndpoint: string
  ) {}

  async isApiHealthy(): Promise<boolean> {
    try {
      await this.httpClient.getJson(this.healthEndpoint);
      return true;
    } catch {
      return false;
    }
  }
}
