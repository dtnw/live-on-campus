'use client'

import { useState, useMemo } from 'react'
import type { CampusEvent, ActiveFilter, FilterTag } from '@/lib/types'
import EventCard from './EventCard'
import FilterBar from './FilterBar'

interface EventListProps {
  events: CampusEvent[]
  today: string
}

export default function EventList({ events, today }: EventListProps) {
  const [activeFilters, setActiveFilters] = useState<ActiveFilter[]>([])

  const filteredEvents = useMemo(() => {
    if (activeFilters.length === 0) return events

    return events.filter(event =>
      activeFilters.some(filter => {
        if (filter === 'today') return event.date === today
        if (filter.startsWith('faculty:')) {
          const faculty = filter.slice('faculty:'.length)
          return event.faculty === faculty
        }
        return event.tags.includes(filter as FilterTag)
      })
    )
  }, [events, activeFilters, today])

  return (
    <div>
      <div className="sticky top-[56px] z-10 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <FilterBar activeFilters={activeFilters} onFilterChange={setActiveFilters} />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 pb-14 bg-gray-50 min-h-[60vh]">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-3">🔍</p>
            <p className="text-lg font-semibold text-gray-700 mb-1">No events found</p>
            <p className="text-sm text-gray-500">Try removing some filters or check back soon.</p>
            <button
              onClick={() => setActiveFilters([])}
              className="mt-4 text-sm text-indigo-600 hover:text-indigo-800 font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-4">
              {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''}
              {activeFilters.length > 0 ? ' matching your filters' : ' on campus'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.map(event => (
                <EventCard key={event.id} event={event} today={today} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
