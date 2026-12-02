// Date helpers that work on local "YYYY-MM-DD" strings, so time zones never shift a stay by a day.
export function localIso(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function addDays(iso: string, days: number) {
  const [y, m, d] = iso.split('-').map(Number)
  return localIso(new Date(y!, m! - 1, d! + days))
}

export function nightsBetween(a: string, b: string) {
  const toUtc = (s: string) => {
    const [y, m, d] = s.split('-').map(Number)
    return Date.UTC(y!, m! - 1, d!)
  }
  return Math.round((toUtc(b) - toUtc(a)) / 864e5)
}

export function fmtDate(iso: string) {
  if (!iso) return 'Select date'
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y!, m! - 1, d!).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}
