// Per-page memory only. No account, task or contact data is persisted to storage.
export function createReadCache(read, { clock = Date.now, ttl = 15000, limit = 16 } = {}) {
  const entries = new Map();
  return {
    clear() { entries.clear(); },
    async get(key, maxAge = ttl) {
      const cached = entries.get(key);
      if (cached && (cached.pending || clock() - cached.at < maxAge)) return structuredClone(await cached.promise);
      const entry = { at: clock(), pending: true };
      entry.promise = Promise.resolve().then(() => read(key)).then(value => { entry.at = clock(); entry.pending = false; return value; }, error => { if (entries.get(key) === entry) entries.delete(key); throw error; });
      entries.delete(key); entries.set(key, entry);
      while (entries.size > limit) entries.delete(entries.keys().next().value);
      return structuredClone(await entry.promise);
    }
  };
}
