import { addEvent } from '@/app/actions'
import Link from 'next/link'

const TAG_OPTIONS = [
  { value: 'free-food', label: '🍕 Free Food' },
  { value: 'networking', label: '🤝 Networking' },
  { value: 'ticketed', label: '🎟 Ticketed' },
  { value: 'club', label: '👥 Club' },
  { value: 'career', label: '💼 Career' },
  { value: 'social', label: '🎉 Social' },
  { value: 'study', label: '📚 Study' },
  { value: 'orientation', label: '🎓 Orientation' },
  { value: 'online', label: '💻 Online' },
]

const FACULTY_OPTIONS = [
  { value: '', label: 'None / All students' },
  { value: 'business', label: '🏦 Business' },
  { value: 'health', label: '🏥 Health' },
  { value: 'engineering', label: '⚙️ Engineering' },
  { value: 'arts', label: '🎨 Arts' },
  { value: 'law', label: '⚖️ Law' },
  { value: 'science', label: '🔬 Science' },
]

const EMOJI_OPTIONS = [
  '📅', '🎓', '🍕', '🎉', '🤝', '💼', '🏆', '🎨',
  '⚙️', '🔬', '📚', '🌟', '🎭', '🏃', '🎮', '🚀',
  '🌍', '🏥', '⚖️', '🤖', '🍔', '☕', '🎵', '🏋️',
]

export default function AdminPage({ searchParams }: { searchParams: { success?: string } }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 font-medium mb-6 transition-colors"
      >
        ← Back to events
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <h1 className="text-2xl font-extrabold text-cyan-500 mb-1">Add an Event</h1>
        <p className="text-gray-500 text-sm mb-6">
          Fill in the details below to publish your event to the campus feed.
        </p>

        {searchParams.success === 'true' && (
          <div className="flex items-center gap-2 bg-green-50 text-green-800 border border-green-200 rounded-xl p-4 mb-6 text-sm">
            <span>✅</span>
            <span>Event published successfully! <Link href="/" className="underline font-medium">View on feed →</Link></span>
          </div>
        )}

        <form action={addEvent} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Title <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              type="text"
              required
              placeholder="e.g. Business Career Fair 2026"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              required
              rows={4}
              placeholder="What's this event about? What should students expect?"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                name="date"
                type="date"
                required
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start <span className="text-red-500">*</span>
                </label>
                <input
                  name="time"
                  type="time"
                  required
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End</label>
                <input
                  name="endTime"
                  type="time"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location <span className="text-red-500">*</span>
              </label>
              <input
                name="location"
                type="text"
                required
                placeholder="e.g. Building A, Room 101"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Organiser <span className="text-red-500">*</span>
              </label>
              <input
                name="organizer"
                type="text"
                required
                placeholder="e.g. Business Society"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Faculty</label>
              <select
                name="faculty"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {FACULTY_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
              <input
                name="capacity"
                type="number"
                min="1"
                placeholder="Leave empty for unlimited"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
            <div className="flex flex-wrap gap-2">
              {TAG_OPTIONS.map(tag => (
                <label
                  key={tag.value}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-full cursor-pointer text-sm hover:bg-gray-50 has-[:checked]:bg-indigo-50 has-[:checked]:border-indigo-400 has-[:checked]:text-indigo-800 transition-colors"
                >
                  <input type="checkbox" name="tags" value={tag.value} className="sr-only" />
                  {tag.label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Icon</label>
            <div className="flex flex-wrap gap-2">
              {EMOJI_OPTIONS.map((emoji, i) => (
                <label
                  key={emoji}
                  className="flex items-center justify-center w-10 h-10 border border-gray-200 rounded-lg cursor-pointer text-xl hover:bg-gray-50 has-[:checked]:bg-indigo-100 has-[:checked]:border-indigo-400 transition-colors"
                >
                  <input
                    type="radio"
                    name="imageEmoji"
                    value={emoji}
                    defaultChecked={i === 0}
                    className="sr-only"
                  />
                  {emoji}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-300 active:scale-[0.99] text-gray-900 font-bold py-3 rounded-xl transition-all duration-150 text-sm"
          >
            Publish Event →
          </button>
        </form>
      </div>
    </div>
  )
}
