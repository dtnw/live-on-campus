import { getEvent } from '@/lib/events'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import RSVPButton from '@/components/RSVPButton'

export const dynamic = 'force-dynamic'

const TAG_LABELS: Record<string, string> = {
  'free-food': '🍕 Free Food',
  'networking': '🤝 Networking',
  'ticketed': '🎟 Ticketed',
  'club': '👥 Club',
  'career': '💼 Career',
  'social': '🎉 Social',
  'study': '📚 Study',
  'orientation': '🎓 Orientation',
  'online': '💻 Online',
}

const FACULTY_LABELS: Record<string, string> = {
  business: '🏦 Business Faculty',
  health: '🏥 Health Faculty',
  engineering: '⚙️ Engineering Faculty',
  arts: '🎨 Arts Faculty',
  law: '⚖️ Law Faculty',
  science: '🔬 Science Faculty',
}

function formatDate(dateStr: string, timeStr: string, endTime?: string): string {
  const date = new Date(`${dateStr}T${timeStr}`)
  const datePart = date.toLocaleDateString('en-AU', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const startTimePart = date.toLocaleTimeString('en-AU', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
  return `${datePart} · ${startTimePart}${endTime ? ` – ${endTime}` : ''}`
}

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  const event = await getEvent(params.id)
  if (!event) notFound()

  const today = new Date().toISOString().split('T')[0]
  const isToday = event.date === today
  const isPast = event.date < today
  const spotsLeft = event.capacity ? event.capacity - event.rsvpCount : null
  const isFull = spotsLeft !== null && spotsLeft <= 0

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 font-medium mb-6 transition-colors"
      >
        ← Back to all events
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-br from-indigo-100 to-purple-100 p-12 text-center relative">
          <span className="text-8xl">{event.imageEmoji}</span>
          {isToday && (
            <span className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full animate-pulse">
              TODAY
            </span>
          )}
          {isPast && (
            <span className="absolute top-4 right-4 bg-gray-400 text-white text-sm font-bold px-3 py-1 rounded-full">
              PAST EVENT
            </span>
          )}
          {isFull && !isPast && (
            <span className="absolute top-4 left-4 bg-orange-500 text-white text-sm font-bold px-3 py-1 rounded-full">
              FULL
            </span>
          )}
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {event.faculty && (
              <span className="text-sm bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-medium">
                {FACULTY_LABELS[event.faculty]}
              </span>
            )}
            {event.tags.map(tag => (
              <span key={tag} className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                {TAG_LABELS[tag] || tag}
              </span>
            ))}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">{event.title}</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-xl text-sm">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">When</p>
              <p className="font-medium text-gray-800">{formatDate(event.date, event.time, event.endTime)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Where</p>
              <p className="font-medium text-gray-800">📍 {event.location}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Organised by</p>
              <p className="font-medium text-gray-800">👤 {event.organizer}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Attendance</p>
              <p className="font-medium text-gray-800">
                {event.rsvpCount} going
                {event.capacity && ` · ${spotsLeft} spots left of ${event.capacity}`}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xs uppercase tracking-wide font-semibold text-gray-400 mb-3">About this event</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{event.description}</p>
          </div>

          {!isPast && (
            <RSVPButton
              eventId={event.id}
              rsvpCount={event.rsvpCount}
              capacity={event.capacity}
            />
          )}

          {isPast && (
            <p className="text-sm text-gray-400 italic">This event has already taken place.</p>
          )}
        </div>
      </div>
    </div>
  )
}
