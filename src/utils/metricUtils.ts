export function format24h(hideSeconds: boolean): string {
  return hideSeconds ? 'HH:MM' : 'HH:MM:ss'
}

export function format12h(hideSeconds: boolean): string {
  return hideSeconds ? 'hh:MM TT' : 'hh:MM:ss TT'
}

export function formatDate(format: string, separator: string): string {
  return format
    .replace('Y', 'yyyy')
    .replace('M', 'mm')
    .replace('D', 'dd')
    .replaceAll('-', separator)
}

export function thresholdValue(max: number, percentage: number): number {
  return (percentage * max) / 100
}
