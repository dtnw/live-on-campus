'use client'

import type { ActiveFilter } from '@/lib/types'

interface FilterConfig {
  id: ActiveFilter
  label: string
  emoji: string
  activeClass: string
}

const FILTERS: FilterConfig[] = [
  { id: 'today', label: 'Today', emoji: '📅', activeClass: 'bg-red-500 text-white border-red-500' },
  { id: 'free-food', label: 'Free Food', emoji: '🍕', activeClass: 'bg-green-500 text-white border-green-500' },
  { id: 'networking', label: 'Networking', emoji: '🤝', activeClass: 'bg-blue-500 text-white border-blue-500' },
  { id: 'ticketed', label: 'Ticketed', emoji: '🎟', activeClass: 'bg-purple-500 text-white border-purple-500' },
  { id: 'club', label: 'Club', emoji: '👥', activeClass: 'bg-orange-500 text-white border-orange-500' },
  { id: 'career', label: 'Career', emoji: '💼', activeClass: 'bg-yellow-500 text-white border-yellow-500' },
  { id: 'faculty:business', label: 'Business', emoji: '🏦', activeClass: 'bg-indigo-500 text-white border-indigo-500' },
  { id: 'faculty:health', label: 'Health', emoji: '🏥', activeClass: 'bg-teal-500 text-white border-teal-500' },
  { id: 'faculty:engineering', label: 'Engineering', emoji: '⚙️', activeClass: 'bg-slate-600 text-white border-slate-600' },
  { id: 'faculty:arts', label: 'Arts', emoji: '🎨', activeClass: 'bg-pink-500 text-white border-pink-500' },
  { id: 'social', label: 'Social', emoji: '🎉', activeClass: 'bg-rose-500 text-white border-rose-500' },
  { id: 'study', label: 'Study', emoji: '📚', activeClass: 'bg-cyan-600 text-white border-cyan-600' },
]

interface FilterBarProps {
  activeFilters: ActiveFilter[]
  onFilterChange: (filters: ActiveFilter[]) => void
}

export default function FilterBar({ activeFilters, onFilterChange }: FilterBarProps) {
  const toggle = (id: ActiveFilter) => {
    if (activeFilters.includes(id)) {
      onFilterChange(activeFilters.filter(f => f !== id))
    } else {
      onFilterChange([...activeFilters, id])
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {FILTERS.map(f => {
          const isActive = activeFilters.includes(f.id)
          return (
            <button
              key={f.id}
              onClick={() => toggle(f.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition-all duration-150 flex-shrink-0 ${
                isActive
                  ? `${f.activeClass} shadow-sm`
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className="text-base leading-none">{f.emoji}</span>
              <span>{f.label}</span>
            </button>
          )
        })}
      </div>
      {activeFilters.length > 0 && (
        <button
          onClick={() => onFilterChange([])}
          className="text-xs text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
        >
          Clear filters ({activeFilters.length} active)
        </button>
      )}
    </div>
  )
}
