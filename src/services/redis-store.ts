// Simple Redis store wrapper (placeholder)

export class RedisStore {
  constructor(private url: string) {}

  async get(key: string): Promise<string | null> {
    // TODO: use a real Redis client
    return null;
  }

  async set(key: string, value: string): Promise<void> {
    // TODO: use a real Redis client
  }
}
