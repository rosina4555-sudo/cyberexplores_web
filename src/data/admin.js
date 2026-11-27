import { articles } from './articles'

export const statuses = {}
articles.forEach((a, i) => {
  statuses[a.slug] = i < 9 ? 'Published' : i < 12 ? 'Scheduled' : 'Draft'
})

export const statusList = ['Published', 'Scheduled', 'Draft']

export function statusCounts() {
  return statusList.reduce((acc, s) => {
    acc[s] = Object.values(statuses).filter((v) => v === s).length
    return acc
  }, {})
}

export const subscribers = [
  { email: 'ada@example.com', section: 'AI', since: '2026-09-02', state: 'Confirmed' },
  { email: 'kwabena@example.com', section: 'Africa Tech', since: '2026-09-14', state: 'Confirmed' },
  { email: 'ines@example.com', section: 'All', since: '2026-10-01', state: 'Confirmed' },
  { email: 'marcus@example.com', section: 'Startups', since: '2026-10-19', state: 'Pending' },
  { email: 'yuki@example.com', section: 'Software', since: '2026-11-03', state: 'Confirmed' },
  { email: 'zainab@example.com', section: 'All', since: '2026-11-21', state: 'Pending' },
]
