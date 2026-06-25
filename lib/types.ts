export type FilterTag =
  | 'free-food'
  | 'networking'
  | 'ticketed'
  | 'club'
  | 'career'
  | 'social'
  | 'study'
  | 'orientation'
  | 'online'

export type Faculty = 'business' | 'health' | 'engineering' | 'arts' | 'law' | 'science'

export type ActiveFilter = FilterTag | `faculty:${Faculty}` | 'today'

export interface CampusEvent {
  id: string
  title: string
  description: string
  date: string       // YYYY-MM-DD
  time: string       // HH:MM (24hr)
  endTime?: string   // HH:MM (24hr)
  location: string
  organizer: string
  tags: FilterTag[]
  faculty?: Faculty
  rsvpCount: number
  capacity?: number
  imageEmoji: string
}
