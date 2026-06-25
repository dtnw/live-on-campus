'use server'

import { getEvents, saveEvents } from '@/lib/events'
import type { CampusEvent, FilterTag, Faculty } from '@/lib/types'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function rsvpToEvent(eventId: string) {
  const events = await getEvents()
  const index = events.findIndex(e => e.id === eventId)
  if (index !== -1) {
    events[index] = { ...events[index], rsvpCount: events[index].rsvpCount + 1 }
    await saveEvents(events)
    revalidatePath('/')
    revalidatePath(`/events/${eventId}`)
  }
}

export async function addEvent(formData: FormData) {
  const tags = formData.getAll('tags') as FilterTag[]
  const facultyValue = formData.get('faculty') as string

  const event: CampusEvent = {
    id: Date.now().toString(),
    title: (formData.get('title') as string).trim(),
    description: (formData.get('description') as string).trim(),
    date: formData.get('date') as string,
    time: formData.get('time') as string,
    endTime: (formData.get('endTime') as string) || undefined,
    location: (formData.get('location') as string).trim(),
    organizer: (formData.get('organizer') as string).trim(),
    tags,
    faculty: facultyValue ? (facultyValue as Faculty) : undefined,
    rsvpCount: 0,
    capacity: formData.get('capacity') ? Number(formData.get('capacity')) : undefined,
    imageEmoji: (formData.get('imageEmoji') as string) || '📅',
  }

  const events = await getEvents()
  events.push(event)
  await saveEvents(events)
  revalidatePath('/')
  redirect('/admin?success=true')
}
