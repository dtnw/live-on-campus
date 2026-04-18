import { getEvents } from '@/lib/events'
import EventList from '@/components/EventList'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const events = await getEvents()
  const today = new Date().toISOString().split('T')[0]

  const todayCount = events.filter(e => e.date === today).length

  return (
    <div>
      <div className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">What&apos;s on campus?</h1>
          <p className="text-indigo-200 text-base">
            {todayCount > 0
              ? `${todayCount} event${todayCount !== 1 ? 's' : ''} happening today — filter to find what matters to you.`
              : 'Find events on campus — from free food to career fairs, filtered just for you.'}
          </p>
        </div>
      </div>
      <EventList events={events} today={today} />
    </div>
  )
}
