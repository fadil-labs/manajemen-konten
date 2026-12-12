import type { ReactNode } from 'react'

/* ------------------------------- KPI ------------------------------- */
export function Kpi({
  label,
  value,
  unit,
  delta,
  hint,
  tone = 'neutral',
  progress,
}: {
  label: string
  value: string
  unit?: string
  delta?: string
  hint?: string
  tone?: 'up' | 'down' | 'warn' | 'neutral'
  progress?: number
}) {
  const toneCls = { up: 'text-brand', down: 'text-rose', warn: 'text-amber', neutral: 'text-mute' }[tone]
  const barCls = {
    up: 'from-brand to-brand-2',
    down: 'from-rose to-violet',
    warn: 'from-amber to-brand',
    neutral: 'from-violet to-brand-2',
  }[tone]
  return (
    <div className="panel panel-hover animate-rise p-4">
      <div className="label">{label}</div>
      <div className="num mt-2 flex items-baseline gap-1.5 text-[26px] font-bold leading-none tracking-tight">
        {value}
        {unit && <span className="text-[12px] font-semibold text-mute">{unit}</span>}
      </div>
      {(delta || hint) && (
        <div className={`mt-2 text-[11.5px] font-semibold ${toneCls}`}>{delta ?? hint}</div>
      )}
      {progress !== undefined && (
        <div className="mt-3 h-[5px] overflow-hidden rounded-full bg-ink-700">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${barCls} transition-all duration-700`}
            style={{ width: `${Math.min(100, Math.max(2, progress))}%` }}
          />
        </div>
      )}
    </div>
  )
}

/* ------------------------------ BADGE ------------------------------ */
const badgeTone = {
  ok: 'bg-brand/12 text-brand ring-brand/25',
  warn: 'bg-amber/12 text-amber ring-amber/25',
  bad: 'bg-rose/12 text-rose ring-rose/25',
  info: 'bg-brand-2/12 text-brand-2 ring-brand-2/25',
  violet: 'bg-violet/12 text-violet ring-violet/25',
  mute: 'bg-white/[0.06] text-mute ring-white/10',
}
export function Badge({
  children,
  tone = 'mute',
  className = '',
}: {
  children: ReactNode
  tone?: keyof typeof badgeTone
  className?: string
}) {
  return <span className={`chip ring-1 ${badgeTone[tone]} ${className}`}>{children}</span>
}

/* ------------------------------ PANEL ------------------------------ */
export function Panel({
  title,
  sub,
  right,
  children,
  className = '',
  pad = true,
}: {
  title?: string
  sub?: string
  right?: ReactNode
  children: ReactNode
  className?: string
  pad?: boolean
}) {
  return (
    <section className={`panel animate-rise ${className}`}>
      {(title || right) && (
        <header className="flex items-start gap-3 border-b border-white/[0.06] px-4 py-3.5">
          <div className="min-w-0">
            {title && <h3 className="text-[13.5px] font-semibold text-slate-100">{title}</h3>}
            {sub && <p className="mt-0.5 text-[11.5px] leading-snug text-mute2">{sub}</p>}
          </div>
          {right && <div className="ml-auto flex shrink-0 items-center gap-2">{right}</div>}
        </header>
      )}
      <div className={pad ? 'p-4' : ''}>{children}</div>
    </section>
  )
}

/* ------------------------------ TABLE ------------------------------ */
export function Th({ children, right }: { children: ReactNode; right?: boolean }) {
  return (
    <th
      className={`whitespace-nowrap px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-mute2 ${
        right ? 'text-right' : 'text-left'
      }`}
    >
      {children}
    </th>
  )
}
export function Td({
  children,
  right,
  className = '',
}: {
  children: ReactNode
  right?: boolean
  className?: string
}) {
  return (
    <td
      className={`border-t border-white/[0.05] px-3 py-2.5 text-[12.5px] ${
        right ? 'num text-right font-semibold' : ''
      } ${className}`}
    >
      {children}
    </td>
  )
}

/* ----------------------------- METERBAR ---------------------------- */
export function Bar({
  value,
  max,
  tone = 'brand',
  label,
}: {
  value: number
  max: number
  tone?: 'brand' | 'rose' | 'amber' | 'violet'
  label?: string
}) {
  const w = max > 0 ? Math.min(100, (value / max) * 100) : 0
  const cls = {
    brand: 'bg-gradient-to-r from-brand-2 to-brand',
    rose: 'bg-gradient-to-r from-violet to-rose',
    amber: 'bg-gradient-to-r from-amber to-rose',
    violet: 'bg-gradient-to-r from-violet to-brand-2',
  }[tone]
  return (
    <div className="flex items-center gap-2">
      <div className="h-[6px] min-w-[56px] flex-1 overflow-hidden rounded-full bg-ink-700">
        <div className={`h-full rounded-full ${cls}`} style={{ width: `${Math.max(w, 1.5)}%` }} />
      </div>
      {label && <span className="num w-[42px] text-right text-[10.5px] font-semibold text-mute">{label}</span>}
    </div>
  )
}

/* ------------------------------ ALERT ------------------------------ */
export function Alert({
  icon,
  title,
  children,
  tone = 'bad',
  action,
}: {
  icon: string
  title: string
  children: ReactNode
  tone?: 'bad' | 'warn' | 'info' | 'ok'
  action?: ReactNode
}) {
  const map = {
    bad: 'border-rose/20 bg-rose/[0.055]',
    warn: 'border-amber/20 bg-amber/[0.05]',
    info: 'border-brand-2/20 bg-brand-2/[0.05]',
    ok: 'border-brand/20 bg-brand/[0.05]',
  }[tone]
  return (
    <div className={`rounded-xl border px-3 py-2.5 ${map}`}>
      <div className="flex gap-2.5">
        <span className="text-[14px] leading-tight">{icon}</span>
        <div className="min-w-0 flex-1">
          <div className="text-[12.3px] font-semibold leading-snug text-slate-100">{title}</div>
          <div className="mt-0.5 text-[11.3px] leading-relaxed text-mute">{children}</div>
          {action && <div className="mt-2">{action}</div>}
        </div>
      </div>
    </div>
  )
}

/* --------------------------- SPARKLINE ----------------------------- */
export function Sparkline({
  data,
  height = 64,
  color = '#34e0a1',
  showArea = true,
  markers,
}: {
  data: number[]
  height?: number
  color?: string
  showArea?: boolean
  markers?: { index: number; label: string; color?: string }[]
}) {
  const w = 100
  const max = Math.max(...data, 1)
  const min = 0
  const pts = data.map((v, i) => {
    const x = (i / Math.max(1, data.length - 1)) * w
    const y = 100 - ((v - min) / (max - min || 1)) * 88 - 6
    return [x, y] as [number, number]
  })
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ')
  const area = `${line} L100,100 L0,100 Z`
  const gid = `g${color.replace('#', '')}${showArea ? 'a' : 'b'}`
  return (
    <div className="relative w-full" style={{ height }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 50, 75].map((y) => (
          <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,.05)" strokeWidth=".4" />
        ))}
        {showArea && <path d={area} fill={`url(#${gid})`} />}
        <path d={line} fill="none" stroke={color} strokeWidth="1.1" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        {markers?.map((m) => {
          const p = pts[m.index]
          if (!p) return null
          return <circle key={m.label} cx={p[0]} cy={p[1]} r="1.5" fill={m.color ?? color} />
        })}
      </svg>
    </div>
  )
}

/* --------------------------- PROGRESS RING -------------------------- */
export function Ring({ value, size = 56, color = '#34e0a1' }: { value: number; size?: number; color?: string }) {
  const r = 18
  const c = 2 * Math.PI * r
  const off = c - (Math.min(100, Math.max(0, value)) / 100) * c
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" className="-rotate-90">
      <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="4" />
      <circle
        cx="22"
        cy="22"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={off}
        style={{ transition: 'stroke-dashoffset .8s ease' }}
      />
    </svg>
  )
}
