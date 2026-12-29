// Everything that only applies on phones and small tablets. Laptops never use
// this layout: usePhone() returns null there. Keep PHONE_QUERY the same as the
// @media rule at the bottom of index.css.
import { memo, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { GalaxyData, Project } from './App'
import { useTrackProject } from './analytics'

const PHONE_QUERY = '(max-width: 900px), (max-height: 500px) and (pointer: coarse)'

export interface PhoneScreen { w: number; h: number }

function readScreen(): PhoneScreen | null {
  return window.matchMedia(PHONE_QUERY).matches
    ? { w: document.documentElement.clientWidth, h: window.innerHeight }
    : null
}

export function usePhone(): PhoneScreen | null {
  const [screen, setScreen] = useState(readScreen)
  useEffect(() => {
    const onResize = () => setScreen((old) => {
      const now = readScreen()
      // The address bar sliding away changes the height a little while
      // scrolling. Ignore that, or the galaxies would jump around.
      if (old && now && old.w === now.w && Math.abs(old.h - now.h) < old.h * 0.25) return old
      return now
    })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return screen
}

// Stops the page behind a pop-up from scrolling.
export function usePageLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [locked])
}

// ── Smaller images ──────────────────────────────────────────────────────────
const originals = import.meta.glob<string>('./imports/*.{jpg,png}', { eager: true, import: 'default' })
const thumbs = import.meta.glob<string>('./phone-images/thumb/*.webp', { eager: true, import: 'default' })
const larges = import.meta.glob<string>('./phone-images/large/*.webp', { eager: true, import: 'default' })

const phoneCopies = new Map(Object.entries(originals).map(([file, url]) => {
  const name = file.replace('./imports/', '')
  return [url, {
    thumb: thumbs[`./phone-images/thumb/${name}.webp`],
    large: larges[`./phone-images/large/${name}.webp`],
  }]
}))

// The phone copy of an image, or the original on laptops (and if there is no copy).
export function pic(url: string, size: 'thumb' | 'large', phone: PhoneScreen | null) {
  return (phone && phoneCopies.get(url)?.[size]) || url
}

// ── Galaxy ──────────────────────────────────────────────────────────────────
// The two centre drawings of each galaxy on a 390px-wide phone: [width, x, y].
// Their files have different empty margins, so each one gets its own width to look
// balanced, and is nudged by x and y (a share of that width) to sit in the middle.
const DRAWING: Record<string, [number, number, number][]> = {
  film: [[324, -0.01, -0.01], [275, -0.01, -0.01]],
  illustration: [[262, -0.07, 0.07], [262, -0.07, 0.07]],
  comics: [[460, 0.01, -0.01], [295, 0.04, 0.02]],
  novel: [[390, -0.19, 0.03], [385, -0.22, 0.04]],
  photography: [[118, 0, 0], [118, 0, 0]],
}

// Photos travel in three rings. Everything in a ring is evenly spaced and moves at
// the same speed, so photos in it never cover each other and are easy to tap.
const RINGS = [
  { f: 1, share: 12 / 27, size: 52, duration: 70 },
  { f: 0.75, share: 9 / 27, size: 48, duration: 56 },
  { f: 0.49, share: 6 / 27, size: 44, duration: 42 },
]

function photoOrbit(i: number, total: number, unit: number) {
  const outer = Math.round(total * RINGS[0].share)
  const middle = Math.round(total * RINGS[1].share)
  const counts = [outer, middle, total - outer - middle]
  const n = i < outer ? 0 : i < outer + middle ? 1 : 2
  const place = i - (n > 0 ? outer : 0) - (n > 1 ? middle : 0)
  const ring = RINGS[n]
  return {
    f: ring.f,
    size: Math.max(44, ring.size * unit), // 44px is the smallest comfortable tap target
    duration: ring.duration,
    delay: -((place + n * 0.4) / counts[n]) * ring.duration,
  }
}

// Orbits are ovals here, so a galaxy fills a tall screen without running off the
// sides. The arm turns inside a vertically stretched box, and each picture is
// turned and squeezed back, so only its path is stretched.
function Orbiter({ rx, ry, size, duration, delay, children }: {
  rx: number; ry: number; size: number; duration: number; delay: number; children: React.ReactNode
}) {
  const stretch = ry / rx
  const spin = `${duration}s linear ${delay}s infinite`
  return (
    <div style={{ position: 'absolute', top: '50%', left: '50%', width: 0, height: 0, transform: `scaleY(${stretch})`, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', width: 0, height: 0, animation: `orbitSpin ${spin}` }}>
        <div style={{ position: 'absolute', left: rx - size / 2, top: -size / 2, width: size, height: size, animation: `orbitSpinReverse ${spin}` }}>
          <div style={{ width: '100%', height: '100%', transform: `scaleY(${1 / stretch})`, pointerEvents: 'auto' }}>{children}</div>
        </div>
      </div>
    </div>
  )
}

function Circle({ project, galaxy, phone, onTap }: { project: Project; galaxy: GalaxyData; phone: PhoneScreen; onTap: () => void }) {
  return (
    <button
      className="nv-circle"
      aria-label={project.title}
      onClick={(e) => { e.stopPropagation(); onTap() }}
      style={{ border: `2px solid ${galaxy.accent}`, boxShadow: `0 0 14px ${galaxy.glow}, 0 0 28px ${galaxy.glow}` }}
    >
      <img src={pic(project.thumbnail, 'thumb', phone)} alt="" loading="lazy" decoding="async" />
      {project.type !== 'image' && <span className="nv-play" />}
    </button>
  )
}

interface PhoneGalaxyProps {
  galaxy: GalaxyData
  phone: PhoneScreen
  center: [string, string]
  active: boolean
  onOpenAll: () => void
  onProject?: (p: Project) => void
}

export const PhoneGalaxy = memo(function PhoneGalaxy({ galaxy, phone, center, active, onOpenAll, onProject }: PhoneGalaxyProps) {
  const [photo, setPhoto] = useState<Project | null>(null)
  usePageLock(photo !== null)
  useTrackProject('Photography', photo)

  const { projects } = galaxy
  const isPhoto = galaxy.id === 'photography'
  const isFilm = galaxy.id === 'film'
  const width = Math.min(phone.w, 860)
  const height = phone.h * 0.84
  const base = Math.min(width, height)
  const unit = base / 390
  const size = isPhoto ? Math.max(44, 52 * unit) : Math.min(230, base * (projects.length <= 3 ? 0.35 : projects.length === 4 ? 0.33 : 0.31))

  // Fit inside the screen, but don't let the oval get too thin.
  let rx = width / 2 - size / 2 - 10
  let ry = height / 2 - size / 2 - 10
  ry = Math.min(ry, rx * 1.55)
  rx = Math.min(rx, ry * 1.7)

  const drawing = (i: 0 | 1) => {
    const [w, x, y] = DRAWING[galaxy.id][i]
    const shown = (i === 1) === active
    return (
      <img src={pic(center[i], 'large', phone)} alt="" loading="lazy" decoding="async" style={{
        position: 'absolute', top: '50%', left: '50%', width: w * unit, height: w * unit, maxWidth: 'none',
        transform: `translate(${x * 100 - 50}%, ${y * 100 - 50}%) scale(${shown ? 1 : 0.88})`,
        objectFit: isPhoto ? 'cover' : 'contain',
        opacity: shown ? 1 : 0, transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
        pointerEvents: 'none',
      }} />
    )
  }

  return (
    <div onClick={onOpenAll} style={{ position: 'relative', width: '100vw', height: ry * 2 + size + 20, cursor: 'pointer' }}>
      {[1, 0.62].map((f) => (
        <div key={f} style={{ position: 'absolute', top: '50%', left: '50%', width: rx * 2 * f, height: ry * 2 * f, transform: 'translate(-50%, -50%)', borderRadius: '50%', border: `1px solid ${galaxy.accent}`, opacity: 0.16 * f, pointerEvents: 'none' }} />
      ))}
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 180 * unit, height: 180 * unit, margin: `${-90 * unit}px 0 0 ${-90 * unit}px`, borderRadius: '50%', background: `radial-gradient(circle, ${galaxy.accent}44, transparent 68%)`, animation: 'galaxyPulse 3.8s ease-in-out infinite', pointerEvents: 'none' }} />

      {/* A phone has no hover, so the centre drawing changes when its galaxy is in view. */}
      {drawing(0)}
      {drawing(1)}

      {projects.map((project, i) => {
        if (isFilm) {
          const angle = (i / projects.length) * 2 * Math.PI - Math.PI / 2
          return (
            <div key={project.id} style={{ position: 'absolute', top: '50%', left: '50%', width: size, height: size, margin: `${Math.sin(angle) * ry - size / 2}px 0 0 ${Math.cos(angle) * rx - size / 2}px`, animation: `floatThumb 3.6s ${(i * 0.52).toFixed(2)}s ease-in-out infinite` }}>
              <Circle project={project} galaxy={galaxy} phone={phone} onTap={() => onProject?.(project)} />
            </div>
          )
        }
        if (isPhoto) {
          const { f, size: s, duration, delay } = photoOrbit(i, projects.length, unit)
          return (
            <Orbiter key={project.id} rx={rx * f} ry={ry * f} size={s} duration={duration} delay={delay}>
              <Circle project={project} galaxy={galaxy} phone={phone} onTap={() => setPhoto(project)} />
            </Orbiter>
          )
        }
        return (
          <Orbiter key={project.id} rx={rx} ry={ry} size={size} duration={34} delay={-(i / projects.length) * 34}>
            <Circle project={project} galaxy={galaxy} phone={phone} onTap={() => onProject?.(project)} />
          </Orbiter>
        )
      })}

      {photo && createPortal(
        <div className="nv-photo" onClick={(e) => { e.stopPropagation(); setPhoto(null) }}>
          <img src={pic(photo.thumbnail, 'large', phone)} alt={photo.title} />
          <p>{photo.title}</p>
          <button>Close</button>
        </div>,
        document.body,
      )}
    </div>
  )
})
