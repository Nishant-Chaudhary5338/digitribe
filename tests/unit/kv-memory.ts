// In-memory stand-in for lib/kv/store, for unit tests that must not touch the network.
const store = new Map<string, unknown>()
export const kv = {
  async set(key: string, value: unknown) {
    store.set(key, value)
  },
  async setNx(key: string, value: unknown) {
    if (store.has(key)) return false
    store.set(key, value)
    return true
  },
  async get<T>(key: string) {
    return (store.get(key) as T) ?? null
  },
  async incr(key: string) {
    const n = ((store.get(key) as number) ?? 0) + 1
    store.set(key, n)
    return n
  },
  async expire() {},
}
