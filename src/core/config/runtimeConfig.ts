export interface RuntimeConfig {
  healthEndpoint: string;
}

export const runtimeConfig: RuntimeConfig = {
  healthEndpoint: "https://jsonplaceholder.typicode.com/todos/1"
};
