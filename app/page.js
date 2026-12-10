'use client'

import { useEffect, useRef, useState } from 'react'

const WEB = 'https://kadeax.com'

const ARROW = <path d="M7 17 17 7M8 7h9v9" />

const SOCIALS = [
  {
    name: 'Telegram',
    handle: 'Canal oficial',
    url: 'https://t.me/+GBLpKIGwksBiNzE0',
    icon: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
  },
  {
    name: 'Instagram',
    handle: '@kjsinvar',
    url: 'https://www.instagram.com/kjsinvar?avpt=MnR4NzBxajcwNA==',
    icon: 'M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.9.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.9.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.9-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.9-.7 1.4-.9.4-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.4-.6.7-.8 1.2-.2.4-.3 1-.4 2.1C2.7 8.5 2.7 8.9 2.7 12s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.4.4.7.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.4.6-.7.8-1.2.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.2-1-.3-2.1-.4C15.5 4 15.1 4 12 4zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 8a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2zm5.1-9.3a1.2 1.2 0 1 1 0 2.3 1.2 1.2 0 0 1 0-2.3z',
  },
  {
    name: 'TikTok',
    handle: '@somoskjefes',
    url: 'https://www.tiktok.com/@somoskjefes?_r=1&_t=ZN-9BW6ZT0CEPG',
    icon: 'M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.1a6.3 6.3 0 1 0 5.4 6.2V8.6a8 8 0 0 0 4.7 1.5V6.8a4.7 4.7 0 0 1-4.7-4.8z',
  },
]

// Iconos con los colores oficiales de cada red
function BrandIcon({ name, d }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {name === 'Telegram' && <circle cx="12" cy="12" r="11" fill="#fff" />}
      {name === 'TikTok' ? (
        <>
          <path d={d} fill="#25F4EE" transform="translate(-0.8 -0.5)" />
          <path d={d} fill="#FE2C55" transform="translate(0.8 0.5)" />
          <path d={d} fill="#fff" />
        </>
      ) : (
        <path d={d} fill={name === 'Telegram' ? '#229ED9' : '#fff'} />
      )}
    </svg>
  )
}

// Tarjeta interactiva: brillo bajo el dedo, inclinación 3D, onda y vibración
function Tap({ className = '', rippleSel, ...props }) {
  const ref = useRef(null)

  const move = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`)
  }
  const reset = () => {
    const el = ref.current
    if (!el) return
    el.classList.remove('touch')
    ;['--rx', '--ry', '--s'].forEach((p) => el.style.removeProperty(p))
  }
  const down = (e) => {
    const el = ref.current
    move(e)
    el.style.setProperty('--s', 0.97)
    if (e.pointerType === 'touch') el.classList.add('touch')
    const r = el.getBoundingClientRect()
    const dot = document.createElement('span')
    dot.className = 'ripple'
    dot.style.left = `${e.clientX - r.left}px`
    dot.style.top = `${e.clientY - r.top}px`
    ;(rippleSel ? el.querySelector(rippleSel) : el).appendChild(dot)
    setTimeout(() => dot.remove(), 700)
    navigator.vibrate?.(12)
  }
  const up = (e) => e.pointerType === 'touch' || ref.current.style.removeProperty('--s')

  return (
    <a
      ref={ref}
      className={`tap ${className}`}
      target="_blank"
      rel="noopener"
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerUp={up}
      onPointerDown={down}
      onTouchEnd={() => setTimeout(reset, 250)}
      {...props}
    />
  )
}

export default function Page() {
  const [ready, setReady] = useState(false)
  const [settled, setSettled] = useState(false)
  const [toast, setToast] = useState(false)
  const [logoSrc, setLogoSrc] = useState('/logo.png')
  const bg = useRef(null)
  const ball = useRef(null)
  const year = new Date().getFullYear()

  useEffect(() => {
    // Si no existe public/logo.png, se queda la "K" de reserva
    const probe = new Image()
    probe.onerror = () => setLogoSrc('/logo.svg')
    probe.src = '/logo.png'
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)))
    const t = setTimeout(() => setSettled(true), 1800)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || reduced || !bg.current) return
      bg.current.style.setProperty('--px', `${(e.clientX / innerWidth - 0.5) * 14}px`)
      bg.current.style.setProperty('--py', `${(e.clientY / innerHeight - 0.5) * 14}px`)
    }
    addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t)
      removeEventListener('pointermove', onMove)
    }
  }, [])

  // Entrada escalonada: cada elemento .rise recibe su retardo según el orden
  const rise = (i, extra = '') => ({
    className: `${extra} ${settled ? '' : 'rise'}`.trim(),
    style: { transitionDelay: settled ? undefined : `${i * 0.07}s` },
  })

  const kick = () => {
    const b = ball.current
    b.classList.remove('kick')
    void b.offsetWidth
    b.classList.add('kick')
    navigator.vibrate?.(15)
  }

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'KJEFES', url: location.href })
      else {
        await navigator.clipboard.writeText(location.href)
        setToast(true)
        setTimeout(() => setToast(false), 1800)
      }
    } catch {}
  }

  return (
    <div className={ready ? 'ready' : ''}>
      <div className="bg" aria-hidden="true">
        <div className="bg-img" ref={bg} />
      </div>

      <main>
        <div className="topbar rise" style={{ transitionDelay: '0s' }}>
          <button ref={ball} className="pill icon-btn ball" aria-label="Balón" onClick={kick}>
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9.5" />
              <path d="m12 7.5 3.3 2.4-1.3 3.9h-4l-1.3-3.9zM12 7.5V2.5M15.3 9.9l4.6-1.6M14 13.8l2.9 4.1M10 13.8l-2.9 4.1M8.7 9.9 4.1 8.3" />
            </svg>
          </button>
          <button className="pill icon-btn" aria-label="Compartir" onClick={share}>
            <svg viewBox="0 0 24 24">
              <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14" />
            </svg>
          </button>
        </div>

        <div className="badge rise" style={{ transitionDelay: '0.07s' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="KJ" onError={() => setLogoSrc('/logo.svg')} />
        </div>
        <h1 className="rise" style={{ transitionDelay: '0.14s' }}>
          KJEFE<i>S</i>
        </h1>

        <div className="label rise" style={{ transitionDelay: '0.21s' }}>Mi herramienta</div>
        <Tap
          href={WEB}
          rippleSel=".featured-in"
          {...rise(5, 'featured')}
        >
          <span className="featured-in">
            <span className="f-ico">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kadeax.png" alt="Kadeax" />
            </span>
            <span className="txt">
              <b className="display">Mi herramienta de análisis</b>
              <small>kadeax.com</small>
            </span>
            <span className="go"><svg viewBox="0 0 24 24">{ARROW}</svg></span>
          </span>
        </Tap>

        <div className="label rise" style={{ transitionDelay: '0.42s' }}>Síguenos en redes</div>
        <div className="socials">
          {SOCIALS.map((s, i) => (
            <Tap key={s.name} href={s.url} {...rise(7 + i, 'social')}>
              <span className={`ico ico-${s.name.toLowerCase()}`}><BrandIcon name={s.name} d={s.icon} /></span>
              <span className="txt">
                <b className="display">{s.name}</b>
                <small>{s.handle}</small>
              </span>
              <span className="follow" aria-hidden="true"><svg viewBox="0 0 24 24">{ARROW}</svg></span>
            </Tap>
          ))}
        </div>

        <footer className="rise" style={{ transitionDelay: '0.9s' }}>© {year} KJEFES</footer>
      </main>

      <div className={`toast${toast ? ' on' : ''}`}>Enlace copiado</div>
    </div>
  )
}
