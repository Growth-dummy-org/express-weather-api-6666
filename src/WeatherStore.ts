// Node/Express + TypeScript weather API (build variant 3)

export interface Weather {
  id: number
  name: string
  notes?: string
}

const items: Weather[] = []
let seq = 0

export function all(): Weather[] {
  return items
}

export function add(name: string): Weather {
  const item: Weather = { id: ++seq, name }
  items.push(item)
  return item
}
