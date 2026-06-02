import type { SiteStatus } from '../../types'

const styles: Record<SiteStatus, string> = {
  healthy: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  warning: 'bg-amber-100 text-amber-800 border-amber-200',
  critical: 'bg-red-100 text-red-800 border-red-200',
}

interface BadgeProps {
  status: SiteStatus
  label?: string
}

export function Badge({ status, label }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${styles[status]}`}
    >
      {label ?? status}
    </span>
  )
}
