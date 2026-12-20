const monthName = new Intl.DateTimeFormat('en', { month: 'short' })

export function calendarProgress(now: Date) {
  const year = now.getFullYear()
  const month = now.getMonth()
  const day = now.getDate()
  const midnight = new Date(year, month, day + 1)

  function period(label: string, start: Date, end: Date) {
    const remaining = end.getTime() - now.getTime()
    const progress = 1 - remaining / (end.getTime() - start.getTime())
    // Count calendar days including today, even across daylight saving changes.
    const days = (Date.UTC(end.getFullYear(), end.getMonth(), end.getDate())
      - Date.UTC(year, month, day)) / 86_400_000
    const minutes = Math.ceil(remaining / 60_000)
    const time = minutes >= 60 ? Math.floor(minutes / 60) + 'h ' + minutes % 60 + 'm' : minutes + 'm'
    return { label, progress, left: days > 1 ? days + ' days' : time }
  }

  return [
    period(String(year), new Date(year, 0, 1), new Date(year + 1, 0, 1)),
    period(monthName.format(now), new Date(year, month, 1), new Date(year, month + 1, 1)),
    period('Today', new Date(year, month, day), midnight)
  ]
}
