import fs from 'fs/promises'
import path from 'path'
import type { CampusEvent } from './types'

const DATA_FILE = path.join(process.cwd(), 'data', 'events.json')

export async function getEvents(): Promise<CampusEvent[]> {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8')
    const events: CampusEvent[] = JSON.parse(data)
    return events.sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`)
      const dateB = new Date(`${b.date}T${b.time}`)
      return dateA.getTime() - dateB.getTime()
    })
  } catch {
    return []
  }
}

export async function getEvent(id: string): Promise<CampusEvent | null> {
  const events = await getEvents()
  return events.find(e => e.id === id) ?? null
}

export async function saveEvents(events: CampusEvent[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(events, null, 2), 'utf-8')
}
