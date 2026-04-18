'use client'

import { useState, useEffect, useTransition } from 'react'
import { rsvpToEvent } from '@/app/actions'

interface RSVPButtonProps {
  eventId: string
  rsvpCount: number
  capacity?: number
}

export default function RSVPButton({ eventId, rsvpCount, capacity }: RSVPButtonProps) {
  const [hasRSVPd, setHasRSVPd] = useState(false)
  const [count, setCount] = useState(rsvpCount)
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    try {
      const stored: string[] = JSON.parse(localStorage.getItem('campus-rsvps') || '[]')
      setHasRSVPd(stored.includes(eventId))
    } catch {}
  }, [eventId])

  const isFull = capacity !== undefined && count >= capacity

  const handleRSVP = () => {
    if (hasRSVPd || isFull || isPending) return

    try {
      const stored: string[] = JSON.parse(localStorage.getItem('campus-rsvps') || '[]')
      stored.push(eventId)
      localStorage.setItem('campus-rsvps', JSON.stringify(stored))
    } catch {}

    setHasRSVPd(true)
    setCount(c => c + 1)

    startTransition(async () => {
      await rsvpToEvent(eventId)
    })
  }

  if (hasRSVPd) {
    return (
      <button
        disabled
        className="bg-green-50 text-green-700 border border-green-200 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 cursor-default"
      >
        <span>✓</span>
        <span>You&apos;re going! ({count} total)</span>
      </button>
    )
  }

  if (isFull) {
    return (
      <button
        disabled
        className="bg-gray-100 text-gray-400 px-6 py-3 rounded-xl font-semibold cursor-not-allowed flex items-center gap-2"
      >
        🚫 Event Full
      </button>
    )
  }

  return (
    <button
      onClick={handleRSVP}
      disabled={isPending}
      className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-150 flex items-center gap-2 disabled:opacity-70"
    >
      {isPending ? (
        <>
          <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Saving...
        </>
      ) : (
        <>🙋 RSVP — {count} going</>
      )}
    </button>
  )
}
