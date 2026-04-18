import Link from 'next/link'
import type { CampusEvent } from '@/lib/types'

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

const TAG_COLORS: Record<string, string> = {
  'free-food': 'bg-green-100 text-green-800',
  'networking': 'bg-blue-100 text-blue-800',
  'ticketed': 'bg-purple-100 text-purple-800',
  'club': 'bg-orange-100 text-orange-800',
  'career': 'bg-yellow-100 text-yellow-800',
  'social': 'bg-pink-100 text-pink-800',
  'study': 'bg-teal-100 text-teal-800',
  'orientation': 'bg-indigo-100 text-indigo-800',
  'online': 'bg-gray-100 text-gray-700',
}

const FACULTY_LABELS: Record<string, string> = {
  business: '🏦 Business',
  health: '🏥 Health',
  engineering: '⚙️ Engineering',
  arts: '🎨 Arts',
  law: '⚖️ Law',
  science: '🔬 Science',
}

function formatDate(dateStr: string, timeStr: string): string {
  const date = new Date(`${dateStr}T${timeStr}`)
  return date.toLocaleDateString('en-AU', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

interface EventCardProps {
  event: CampusEvent
  today: string
}

export default function EventCard({ event, today }: EventCardProps) {
  const isToday = event.date === today
  const isPast = event.date < today

  return (
    <Link href={`/events/${event.id}`} className="block group h-full">
      <div
        className={`bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow duration-200 h-full flex flex-col ${
          isPast ? 'opacity-60 border-gray-100' : 'border-gray-100'
        }`}
      >
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 text-center relative flex-shrink-0">
          <span className="text-5xl">{event.imageEmoji}</span>
          {isToday && (
            <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-pulse">
              TODAY
            </span>
          )}
          {isPast && (
            <span className="absolute top-2 right-2 bg-gray-400 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              PAST
            </span>
          )}
        </div>

        <div className="p-4 flex flex-col flex-1">
          <p className="text-xs font-semibold text-indigo-600 mb-1">
            {formatDate(event.date, event.time)}
          </p>
          <h3 className="font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors line-clamp-2 mb-2 text-sm leading-snug">
            {event.title}
          </h3>

          <div className="text-xs text-gray-500 space-y-0.5 mb-3">
            <p className="flex items-center gap-1 truncate">
              <span>📍</span>
              <span className="truncate">{event.location}</span>
            </p>
            <p className="flex items-center gap-1 truncate">
              <span>👤</span>
              <span className="truncate">{event.organizer}</span>
            </p>
          </div>

          <p className="text-xs text-gray-600 line-clamp-2 mb-3 flex-1">{event.description}</p>

          <div className="flex flex-wrap gap-1 mt-auto">
            {event.faculty && (
              <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full font-medium">
                {FACULTY_LABELS[event.faculty]}
              </span>
            )}
            {event.tags.slice(0, 2).map(tag => (
              <span
                key={tag}
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[tag] || 'bg-gray-100 text-gray-700'}`}
              >
                {TAG_LABELS[tag] || tag}
              </span>
            ))}
            {event.tags.length > 2 && (
              <span className="text-xs text-gray-400 px-1 py-0.5">+{event.tags.length - 2}</span>
            )}
          </div>

          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
            <span>{event.rsvpCount} going</span>
            {event.capacity && event.capacity - event.rsvpCount > 0 && (
              <span>{event.capacity - event.rsvpCount} spots left</span>
            )}
            {event.capacity && event.capacity - event.rsvpCount <= 0 && (
              <span className="text-red-500 font-medium">Full</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
