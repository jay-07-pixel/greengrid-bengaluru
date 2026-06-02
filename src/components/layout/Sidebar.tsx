import {
  BarChart3,
  BookOpen,
  LayoutDashboard,
  Leaf,
  Map,
} from 'lucide-react'
import type { PageId } from '../../types'

interface SidebarProps {
  page: PageId
  onNavigate: (page: PageId) => void
}

const navItems: { id: PageId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'map', label: 'Map Explorer', icon: Map },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'methodology', label: 'Methodology', icon: BookOpen },
]

export function Sidebar({ page, onNavigate }: SidebarProps) {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-brand-800 text-white">
      <div className="border-b border-white/10 px-5 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-brand-200">
              Live Dashboard
            </p>
            <h1 className="text-lg font-bold leading-tight">GreenGrid</h1>
            <p className="text-sm text-brand-200">Bengaluru</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = page === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                active
                  ? 'bg-white/15 text-white'
                  : 'text-brand-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </button>
          )
        })}
      </nav>

      <div className="border-t border-white/10 p-4 text-xs text-brand-200">
        <p className="font-medium text-white">Research-grade dashboard</p>
        <p className="mt-1 leading-relaxed">
          Tested · Documented · Reproducible
        </p>
      </div>
    </aside>
  )
}
