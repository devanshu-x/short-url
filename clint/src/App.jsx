import { useState } from 'react'

export default function App() {
  const [url, setUrl] = useState('')
  const [shortId, setShortId] = useState('')
  const [clicks, setClicks] = useState(null)
  const [error, setError] = useState('')

  async function shorten(e) {
    e.preventDefault()
    setError('')
    setClicks(null)
    const res = await fetch('/url', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    })
    if (!res.ok) return setError('Could not shorten the URL')
    const data = await res.json()
    setShortId(data.id)
  }

  async function getClicks() {
    const res = await fetch(`/url/analytics/${shortId}`)
    if (!res.ok) return setError('Could not get clicks')
    const data = await res.json()
    setClicks(data.totalClicks)
  }

  const shortLink = `http://localhost:3000/${shortId}`

  return (
    <main className="grid min-h-screen place-items-center bg-beige px-4">
      <div className="w-full max-w-2xl">
        <h1 className="mb-6 text-center text-4xl font-bold text-deep">
          URL Shortener
        </h1>

        <form
          onSubmit={shorten}
          className="flex gap-2 rounded-full border-2 border-sage bg-white/60 p-1.5 focus-within:border-moss focus-within:ring-4 focus-within:ring-moss/20"
        >
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            required
            className="min-w-0 flex-1 bg-transparent px-5 text-deep placeholder-moss/60 outline-none"
          />
          <button className="rounded-full bg-forest px-6 py-3 font-medium text-beige transition hover:bg-deep">
            Shorten
          </button>
        </form>

        {shortId && (
          <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-sage bg-white/60 p-4">
            <div className="min-w-0">
              <a
                href={shortLink}
                target="_blank"
                rel="noreferrer"
                className="block truncate font-mono text-lg font-semibold text-forest hover:underline"
              >
                {shortLink}
              </a>
              {clicks !== null && (
                <p className="mt-1 text-sm text-moss">Total clicks: {clicks}</p>
              )}
            </div>
            <button
              onClick={getClicks}
              className="shrink-0 rounded-lg bg-sage px-4 py-2 text-sm font-medium text-deep transition hover:bg-moss hover:text-white"
            >
              Show clicks
            </button>
          </div>
        )}

        {error && (
          <p className="mt-4 text-center font-medium text-red-700">{error}</p>
        )}
      </div>
    </main>
  )
}