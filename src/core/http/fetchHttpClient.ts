export interface HttpClient {
  getJson<T>(url: string): Promise<T>;
}

export class FetchHttpClient implements HttpClient {
  async getJson<T>(url: string): Promise<T> {
    const response = await fetch(url);
    return response.json() as Promise<T>;
  }
}
