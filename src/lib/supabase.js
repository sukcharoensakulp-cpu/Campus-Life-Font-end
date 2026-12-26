// เชื่อมต่อ Supabase Data API สำหรับดึงข้อมูลเกมฝั่งผู้เล่นบนมือถือ

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '')
const SUPABASE_KEY = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  ''
).trim()

export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_KEY)

export async function supabaseSelect(table, query = 'select=*') {
  if (!hasSupabase) return null
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
    headers: {
      apikey: SUPABASE_KEY,
      Accept: 'application/json'
    }
  })
  if (!res.ok) {
    throw new Error(`Supabase error (${res.status})`)
  }
  return res.json()
}
