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

const FACULTY_LABELS: Record<string, string> = {
  business: '🏦 Business',
  health: '🏥 Health',
  engineering: '⚙️ Engineering',
  arts: '🎨 Arts',
  law: '⚖️ Law',
  science: '🔬 Science',
}

// Pastel card header colors — City Kids style
const CARD_BG: Record<string, string> = {
  'free-food':   'bg-orange-100',
  'networking':  'bg-blue-100',
  'ticketed':    'bg-purple-100',
  'club':        'bg-pink-100',
  'career':      'bg-green-100',
  'social':      'bg-rose-100',
  'study':       'bg-teal-100',
  'orientation': 'bg-yellow-100',
  'online':      'bg-sky-100',
}

const FACULTY_BG: Record<string, string> = {
  business:    'bg-indigo-100',
  health:      'bg-emerald-100',
  engineering: 'bg-slate-100',
  arts:        'bg-fuchsia-100',
  law:         'bg-amber-100',
  science:     'bg-cyan-100',
}

function getCardBg(event: CampusEvent): string {
  if (event.faculty && FACULTY_BG[event.faculty]) return FACULTY_BG[event.faculty]
  if (event.tags[0] && CARD_BG[event.tags[0]]) return CARD_BG[event.tags[0]]
  return 'bg-cyan-100'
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
  const cardBg = getCardBg(event)

  return (
    <Link href={`/events/${event.id}`} className="block group h-full">
      <div className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 h-full flex flex-col ${isPast ? 'opacity-60' : ''}`}>
        {/* Pastel header — City Kids style */}
        <div className={`${cardBg} px-6 pt-8 pb-6 text-center relative flex-shrink-0`}>
          <span className="text-6xl">{event.imageEmoji}</span>
          {isToday && (
            <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              TODAY
            </span>
          )}
          {isPast && (
            <span className="absolute top-3 right-3 bg-gray-400 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              PAST
            </span>
          )}
        </div>

        {/* White body */}
        <div className="p-4 flex flex-col flex-1">
          <p className="text-xs font-semibold text-cyan-500 mb-1">
            {formatDate(event.date, event.time)}
          </p>
          <h3 className="font-extrabold text-gray-800 group-hover:text-cyan-600 transition-colors text-base leading-snug mb-2 line-clamp-2">
            {event.title}
          </h3>

          <div className="text-xs text-gray-500 space-y-0.5 mb-3">
            <p className="flex items-center gap-1 truncate">
              <span>📍</span><span className="truncate">{event.location}</span>
            </p>
            <p className="flex items-center gap-1 truncate">
              <span>👤</span><span className="truncate">{event.organizer}</span>
            </p>
          </div>

          <p className="text-xs text-gray-500 line-clamp-2 mb-3 flex-1">{event.description}</p>

          <div className="flex flex-wrap gap-1 mb-3">
            {event.faculty && (
              <span className="text-xs bg-cyan-50 text-cyan-700 border border-cyan-200 px-2 py-0.5 rounded-full font-medium">
                {FACULTY_LABELS[event.faculty]}
              </span>
            )}
            {event.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                {TAG_LABELS[tag] || tag}
              </span>
            ))}
            {event.tags.length > 2 && (
              <span className="text-xs text-gray-400 px-1">+{event.tags.length - 2}</span>
            )}
          </div>

          <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
            <span className="text-xs text-gray-400">{event.rsvpCount} going</span>
            <span className="text-sm font-bold text-cyan-500 group-hover:text-cyan-700 transition-colors">
              Learn More →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
