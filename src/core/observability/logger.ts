export interface Logger {
  info(message: string, context?: Record<string, string>): void;
}

export class ConsoleLogger implements Logger {
  info(message: string, context?: Record<string, string>): void {
    if (context) {
      console.log(message, context);
      return;
    }
    console.log(message);
  }
}
