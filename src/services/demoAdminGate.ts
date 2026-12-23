// Temporary static UI lock only. Public source and distributed files remain readable.
// Store only a scoped, short-lived proof in this tab. Never persist the password.
type Role = 'staff' | 'admin'
const locks = {
  staff: { salt: '5fd612d3ce113e3b7bb727973917372a', digest: '57afbdb1bfc0fb716ff61e443592a33a5cf1d79c1274c617f66265957432ba5e' },
  admin: { salt: '96c34f96077cecd2ac1d5b7fba440a74', digest: '466269be866c3bee55fd01bffe1ebda18cfd35514c9417392c43f8eebd4bc257' },
}
const lifetime = { staff: 12 * 60 * 60_000, admin: 30 * 60_000 }
const sessionKey = (role: Role) => 'cph.web.lock.v2.' + role
const encode = (s: string) => new TextEncoder().encode(s)

async function matches(role: Role, proof: Uint8Array<ArrayBuffer>) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', proof))
  const digest = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
  return digest === locks[role].digest
}

export function lock(role: Role) {
  try {
    sessionStorage.removeItem(sessionKey(role))
    if (role === 'staff') sessionStorage.removeItem(sessionKey('admin'))
  } catch { /* A blocked storage API cannot resume a session. */ }
}

export async function unlock(role: Role, password: string): Promise<number> {
  if (!password || password.length > 128) return 0
  const key = await crypto.subtle.importKey('raw', encode(password), 'PBKDF2', false, ['deriveBits'])
  const proof = new Uint8Array(await crypto.subtle.deriveBits({
    name: 'PBKDF2', salt: encode(locks[role].salt), iterations: 600000, hash: 'SHA-256',
  }, key, 256))
  if (!await matches(role, proof)) return 0
  const expires = Date.now() + lifetime[role]
  sessionStorage.setItem(sessionKey(role), JSON.stringify({ proof: btoa(String.fromCharCode(...proof)), expires }))
  return expires
}

export async function resume(role: Role): Promise<number> {
  try {
    const raw = sessionStorage.getItem(sessionKey(role))
    if (!raw) return 0
    const { proof, expires } = JSON.parse(raw)
    const remaining = expires - Date.now()
    if (!Number.isSafeInteger(expires) || remaining <= 0 || remaining > lifetime[role]) return 0
    const bytes = Uint8Array.from(atob(proof), c => c.charCodeAt(0))
    return bytes.length === 32 && await matches(role, bytes) ? expires : 0
  } catch { return 0 }
}

// Used by the existing editor's "return to staff" action.
export function revokeDemoAdminSession() {
  lock('admin')
}
