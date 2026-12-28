import React from 'react'
import Reveal from './Reveal'

/** Memecah teks menjadi kata yang naik satu per satu dari balik garis. */
export function Words({ children, start = 0 }) {
  let n = start
  const walk = (node) =>
    React.Children.map(node, (child) => {
      if (typeof child === 'string')
        return child.split(/(\s+)/).map((w, i) =>
          !w ? null : /^\s+$/.test(w) ? (
            ' '
          ) : (
            <span key={i} className="word-mask">
              <span data-word className="word" style={{ '--w': n++ }}>
                {w}
              </span>
            </span>
          )
        )
      return React.isValidElement(child) ? React.cloneElement(child, {}, walk(child.props.children)) : child
    })
  return walk(children)
}

/** Judul yang sama untuk semua bagian Beranda. */
export function SectionHead({ children, desc, className = '' }) {
  return (
    <Reveal variant="none" className={className}>
      <h2 className="text-balance font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#00172F] sm:text-[44px] lg:text-[52px]">
        <Words>{children}</Words>
      </h2>
      {desc && <p className="word-after mt-4 max-w-[46ch] text-base leading-relaxed text-[#535862] sm:text-[17px]">{desc}</p>}
    </Reveal>
  )
}

/** Garis kemajuan yang bisa ditekan: dipakai kuis dan cek rumah. */
export function Steps({ items, current, onSelect }) {
  return (
    <div className="flex gap-1.5">
      {items.map((it, i) => (
        <button
          key={it.id}
          type="button"
          aria-label={it.label}
          aria-current={i === current ? 'step' : undefined}
          onClick={() => onSelect(i)}
          className="group flex h-8 flex-1 items-center"
        >
          <span
            className={`w-full rounded-full transition-all duration-300 ${i === current ? 'h-2.5' : 'h-1.5'} ${
              it.state === 'good'
                ? 'bg-[#00C763]'
                : it.state === 'bad'
                ? 'bg-[#F08B72]'
                : i === current
                ? 'bg-[#8FDCB2]'
                : 'bg-[#DCE5E0] group-hover:bg-[#B9CEC2]'
            }`}
          />
        </button>
      ))}
    </div>
  )
}

export const pillPrimary =
  'group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#01EA75] px-7 text-base font-semibold text-[#00172F] transition hover:bg-[#00D96B] active:translate-y-px'
export const pillOutline =
  'inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#BFD3C8] bg-white px-7 text-base font-medium text-[#00172F] transition hover:border-[#00C763] hover:bg-[#ECFDF3] active:translate-y-px'
