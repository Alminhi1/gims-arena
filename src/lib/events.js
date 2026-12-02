// events.js: loads events from Supabase and turns each row into the shape EventCard expects.
import { supabase } from './supabaseClient'
import arenaImg from '../assets/event-arena.jpg'
import keyboardImg from '../assets/event-keyboard.jpg'
import headsetImg from '../assets/event-headset.jpg'
import esportsImg from '../assets/event-esports.jpg'
import controllerImg from '../assets/event-controller.jpg'
import codingImg from '../assets/event-coding.jpg'
import hackathonImg from '../assets/event-hackathon.jpg'
import rgbImg from '../assets/event-rgb.jpg'

// The columns we read (we never use "*", so new private columns can't leak by accident)
export const EVENT_COLUMNS =
  'id, title, category, description, rules, fee, fee_type, prize_text, team_min, team_max, capacity, venue, contact, starts_at, ends_at, registration_opens_at, registration_closes_at, status, poster_path'

const TIME_ZONE = 'Asia/Karachi' // everyone sees campus time
const CATEGORY_LABEL = { gaming: 'Gaming', programming: 'Programming', other: 'Other' }

// Until an organizer uploads a poster, an event gets one of these stock photos
const STOCK_IMAGES = {
  gaming: [controllerImg, esportsImg, headsetImg, rgbImg, keyboardImg, arenaImg],
  programming: [codingImg, hackathonImg, keyboardImg],
  other: [arenaImg, esportsImg],
}

function pickStockImage(row) {
  const list = STOCK_IMAGES[row.category] ?? STOCK_IMAGES.other
  let sum = 0
  for (const ch of row.id) sum += ch.charCodeAt(0)
  return list[sum % list.length] // the same event always gets the same photo
}

export function posterUrl(row) {
  if (row.poster_path) {
    return supabase.storage.from('event-posters').getPublicUrl(row.poster_path).data.publicUrl
  }
  return pickStockImage(row)
}

// The status shown on the website is worked out from the dates, so it is never out of date.
export function eventStatus(row, now = new Date()) {
  if (row.status === 'cancelled') return 'Closed'
  const start = new Date(row.starts_at)
  const end = row.ends_at ? new Date(row.ends_at) : new Date(start.getTime() + 6 * 3600 * 1000)
  const opens = row.registration_opens_at ? new Date(row.registration_opens_at) : null
  const closes = row.registration_closes_at ? new Date(row.registration_closes_at) : start

  if (now >= start && now <= end) return 'Live'
  if (now > end) return 'Closed'
  if (opens && now < opens) return 'Upcoming'
  if (now > closes) return 'Closed'
  return 'Open'
}

export function formatFee(row) {
  if (row.fee === 0) return 'Free'
  const amount = `PKR ${row.fee.toLocaleString('en-US')}`
  return row.fee_type === 'per_team' ? `${amount} / Team` : amount
}

export function formatDateLabel(iso) {
  const d = new Date(iso)
  const date = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: TIME_ZONE }).toUpperCase()
  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: TIME_ZONE })
  return `${date} • ${time}`
}

export function teamLabel(row) {
  if (row.team_max === 1) return 'Solo'
  return row.team_min === row.team_max ? `Team of ${row.team_max}` : `Team of ${row.team_min}-${row.team_max}`
}

// Database row -> the object EventCard shows
export function toCardEvent(row) {
  const category = CATEGORY_LABEL[row.category] ?? 'Other'
  return {
    id: row.id,
    title: row.title,
    category,
    subCategory: `${category} • ${teamLabel(row)}`,
    status: eventStatus(row),
    fee: formatFee(row),
    feeValue: row.fee,
    prize: row.prize_text || 'TBA',
    dateLabel: formatDateLabel(row.starts_at),
    venue: row.venue || 'Venue to be announced',
    slotsLeft: `${row.capacity} slots`,
    targetDate: row.starts_at,
    image: posterUrl(row),
    description: row.description,
  }
}

// Public events only. The extra .in() matters: a logged-in organizer can also read their own
// drafts, and drafts must never show on the public list.
export async function fetchPublicEvents() {
  const { data, error } = await supabase
    .from('events')
    .select(EVENT_COLUMNS)
    .in('status', ['published', 'cancelled'])
    .order('starts_at', { ascending: true })
    .limit(200)
  if (error) throw error
  return data.map(toCardEvent)
}
// One public event by id (the raw database row). Returns null when it does not exist,
// is not public, or the id is not a valid id.
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function fetchPublicEvent(id) {
  if (!UUID_RE.test(id)) return null
  const { data, error } = await supabase
    .from('events')
    .select(EVENT_COLUMNS)
    .eq('id', id)
    .in('status', ['published', 'cancelled'])
    .maybeSingle()
  if (error) throw error
  return data
}

// Dates typed in the event form are campus time (Pakistan, UTC+5, no daylight saving time).
export function fromCampusInput(value) {
  if (!value) return null
  const withSeconds = value.length === 16 ? `${value}:00` : value
  return new Date(`${withSeconds}+05:00`).toISOString()
}

// Database date -> the text a datetime-local box needs, shown in campus time
export function toCampusInput(iso) {
  if (!iso) return ''
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(iso))
  const get = (type) => parts.find((p) => p.type === type).value
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`
}