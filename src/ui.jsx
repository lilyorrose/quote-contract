import { useState } from 'react'

export function Section({ n, title, hint, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className="rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,24,39,0.04)] ring-1 ring-[#eef1f4]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2.5 px-4 py-3.5 text-left"
        aria-expanded={open}
      >
        {n ? (
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-toss text-[12px] font-bold text-white">
            {n}
          </span>
        ) : null}
        <span className="flex-1">
          <span className="block text-[14.5px] font-semibold text-ink">{title}</span>
          {hint ? <span className="mt-0.5 block text-[11.5px] text-faint">{hint}</span> : null}
        </span>
        <span className={`text-[11px] text-faint transition ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open ? <div className="space-y-3 border-t border-[#f2f4f6] px-4 py-4">{children}</div> : null}
    </section>
  )
}

export function Field({ label, hint, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-baseline gap-1.5 text-[12px] font-medium text-sub">
        {label}
        {hint ? <span className="text-[10.5px] font-normal text-faint">{hint}</span> : null}
      </span>
      {children}
    </label>
  )
}

export function TextInput({ value, onChange, placeholder, type = 'text', inputMode, ...rest }) {
  return (
    <input
      type={type}
      inputMode={inputMode}
      value={value ?? ''}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="field-input"
      {...rest}
    />
  )
}

export function TextArea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      rows={rows}
      value={value ?? ''}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="field-input resize-y leading-relaxed"
    />
  )
}

export function Switch({ checked, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-[12.5px] text-ink">
      <input
        type="checkbox"
        checked={!!checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 shrink-0 accent-[#3182f6]"
      />
      {label}
    </label>
  )
}

export function Chip({ active, onClick, children, tone = 'default' }) {
  const base =
    'rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition select-none cursor-pointer'
  const tones = {
    default: active
      ? 'border-toss bg-toss-weak text-toss-dark'
      : 'border-[#e5e8eb] bg-white text-sub hover:border-[#cfd6dd]',
    soft: active
      ? 'border-[#c9e9db] bg-[#eafaf3] text-[#0b8a55]'
      : 'border-[#e5e8eb] bg-white text-sub hover:border-[#cfd6dd]',
  }
  return (
    <button type="button" onClick={onClick} className={`${base} ${tones[tone]}`} aria-pressed={active}>
      {children}
    </button>
  )
}

export function Button({ children, onClick, variant = 'ghost', className = '', ...rest }) {
  const styles = {
    primary: 'bg-toss text-white hover:bg-toss-dark',
    ghost: 'bg-white text-ink ring-1 ring-[#e5e8eb] hover:bg-[#f9fafb]',
    quiet: 'bg-transparent text-sub hover:bg-[#f2f4f6]',
    danger: 'bg-white text-[#e05252] ring-1 ring-[#f3d4d4] hover:bg-[#fff7f7]',
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export function Money({ value, onChange, placeholder = '0', ...rest }) {
  return (
    <input
      type="text"
      inputMode="numeric"
      value={value === 0 || value === '' ? '' : Number(value).toLocaleString('ko-KR')}
      placeholder={placeholder}
      onChange={(e) => {
        const raw = e.target.value.replace(/[^\d]/g, '')
        onChange(raw === '' ? 0 : Number(raw))
      }}
      className="field-input num-input"
      {...rest}
    />
  )
}
