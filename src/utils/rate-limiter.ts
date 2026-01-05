// Simple rate limiter placeholder

export class RateLimiter {
  constructor(private callsPerSecond = 1) {}

  async schedule<T>(fn: () => Promise<T>): Promise<T> {
    // TODO: implement proper queuing/throttling
    return fn();
  }
}
