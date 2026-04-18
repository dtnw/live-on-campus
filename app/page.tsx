import { getEvents } from '@/lib/events'
import EventList from '@/components/EventList'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const events = await getEvents()
  const today = new Date().toISOString().split('T')[0]

  const todayCount = events.filter(e => e.date === today).length

  return (
    <div>
      <div className="bg-white pt-10 pb-6 px-4 border-b border-gray-100">
        <div className="max-w-5xl mx-auto flex items-center gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-cyan-500 leading-tight mb-2">
              What&apos;s on<br />campus today?
            </h1>
            <p className="text-gray-600 text-base max-w-md">
              {todayCount > 0
                ? `${todayCount} event${todayCount !== 1 ? 's' : ''} happening today — filter to find what matters to you.`
                : 'Find events on campus — from free food to career fairs, filtered just for you.'}
            </p>
          </div>
          <div className="hidden sm:block text-8xl ml-auto select-none">🎓</div>
        </div>
      </div>
      <EventList events={events} today={today} />
    </div>
  )
}
