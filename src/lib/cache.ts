// This is a mock Redis client for demonstration purposes.
// In a real application, you would use the 'redis' package to connect to a Redis server.

const cache = new Map<string, string>();

export const redis = {
  get: async (key: string): Promise<string | null> => {
    console.log(`[MOCK REDIS] GET: ${key}`);
    return cache.get(key) || null;
  },
  set: async (key: string, value: string, options?: { EX: number }): Promise<'OK'> => {
    console.log(`[MOCK REDIS] SET: ${key}`, options ? `(EX: ${options.EX})` : '');
    cache.set(key, value);
    if (options?.EX) {
      setTimeout(() => {
        cache.delete(key);
        console.log(`[MOCK REDIS] EXPIRED: ${key}`);
      }, options.EX * 1000);
    }
    return 'OK';
  },
  del: async (key: string): Promise<number> => {
    console.log(`[MOCK REDIS] DEL: ${key}`);
    return cache.delete(key) ? 1 : 0;
  },
};
