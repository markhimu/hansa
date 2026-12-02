export type LightboxItem = { image: string; caption?: string }

export function useLightbox() {
  const items = useState<LightboxItem[]>('lb-items', () => [])
  const index = useState<number>('lb-index', () => -1)

  const open = (list: LightboxItem[], i = 0) => {
    items.value = list
    index.value = i
  }
  const close = () => { index.value = -1 }
  const step = (d: number) => {
    const n = items.value.length
    if (n) index.value = (index.value + d + n) % n
  }
  return { items, index, open, close, step }
}
