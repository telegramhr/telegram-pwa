const axios = require('axios')

/*
 * Articles for the Unlock December homepage widget, read from the Borko
 * landing (native advent-2026). The landing prints all its articles as JSON in
 * <script id="advent-data">, built from the ACF repeaters on the native post,
 * so whatever the editors add there shows up here without a WP deploy.
 */
const LANDING_URL =
  process.env.UNLOCK_DECEMBER_URL ||
  'https://www.telegram.hr/native/adventski-vodic/'

const TTL_MS = 10 * 60 * 1000
const STALE_FALLBACK_MS = 24 * 60 * 60 * 1000
const DATA_RE = /<script[^>]*id=["']advent-data["'][^>]*>([\s\S]*?)<\/script>/i

// City activities have no tree category, so they get the campaign label.
const FALLBACK_LABEL = 'Advent'
const CITY_CATEGORY = 'Zimske aktivnosti'

const RETRY_MS = 60 * 1000

let cache = null
let inflight = null
let failedAt = 0

function shape(story) {
  return {
    id: story.id,
    title: story.title,
    excerpt: story.excerpt || '',
    image: story.image || '',
    imageAlt: story.image_alt || story.title,
    url: story.url,
    label:
      story.category && story.category !== CITY_CATEGORY
        ? story.category
        : FALLBACK_LABEL,
  }
}

// The landing lists articles grouped by category. Deal them out one category
// at a time so that every set of four on the homepage is a mix.
function interleave(articles) {
  const groups = new Map()
  for (const a of articles) {
    if (!groups.has(a.label)) groups.set(a.label, [])
    groups.get(a.label).push(a)
  }
  const queues = [...groups.values()]
  const out = []
  while (out.length < articles.length) {
    for (const q of queues) if (q.length) out.push(q.shift())
  }
  return out
}

function send(res, status, body, maxAge = 300) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', `public, max-age=${maxAge}`)
  res.end(JSON.stringify(body))
}

async function load() {
  const upstream = await axios.get(LANDING_URL, {
    timeout: 8000,
    responseType: 'text',
    headers: {
      'User-Agent':
        'Mozilla/5.0 (compatible; TelegramPWA/1.0; +https://www.telegram.hr)',
      Accept: 'text/html',
    },
  })
  const match = DATA_RE.exec(upstream.data || '')
  if (!match) throw new Error('advent-data JSON not found on landing')

  const data = JSON.parse(match[1])
  const articles = interleave(
    (data.stories || [])
      .filter((s) => s && s.published !== false && s.url && s.title)
      .map(shape)
  )
  if (!articles.length) throw new Error('landing has no articles')
  return { landing: LANDING_URL, articles, updatedAt: Date.now() }
}

// At most one request to the landing at a time per process, and none for
// RETRY_MS after a failure, so a slow or broken landing is not hammered.
function refresh() {
  if (inflight) return inflight
  if (Date.now() - failedAt < RETRY_MS) {
    return Promise.reject(new Error('upstream failed recently'))
  }
  inflight = load()
    .then((body) => {
      cache = { at: Date.now(), body }
      return body
    })
    .catch((err) => {
      failedAt = Date.now()
      // eslint-disable-next-line no-console
      console.error('[unlock-december middleware] upstream failed:', {
        message: err.message,
        status: err.response && err.response.status,
      })
      throw err
    })
    .finally(() => {
      inflight = null
    })
  return inflight
}

module.exports = async function (req, res) {
  const age = cache ? Date.now() - cache.at : Infinity

  if (age < TTL_MS) return send(res, 200, cache.body)

  // Expired but recent enough: answer from cache now, refresh in the background.
  if (age < STALE_FALLBACK_MS) {
    refresh().catch(() => {})
    return send(res, 200, cache.body)
  }

  try {
    return send(res, 200, await refresh())
  } catch (err) {
    return send(res, 502, { error: 'upstream_failed' }, 60)
  }
}
