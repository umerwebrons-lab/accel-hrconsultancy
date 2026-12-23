import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { asset } from '../data/content'
import { prefersReducedMotion, stopScroll } from '../hooks/smooth'

const WORD = 'ACCEL'
const LEVELS = [2, 4, 8, 16, 32] // blocky stages, pre-rendered once
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

function loadImage(src) {
  return new Promise((res) => {
    const im = new Image()
    im.onload = () => res(im)
    im.onerror = () => res(null)
    im.src = src
    setTimeout(() => res(im.complete && im.naturalWidth ? im : null), 2500)
  })
}

// Pre-render a bitmap at each block size so a frame only ever blits cached images.
function buildLevels(base, w, h, dpr) {
  const out = { 1: base }
  const small = document.createElement('canvas')
  const sc = small.getContext('2d')
  for (const b of LEVELS) {
    const sw = Math.max(1, Math.ceil(w / b)), sh = Math.max(1, Math.ceil(h / b))
    small.width = sw; small.height = sh
    sc.imageSmoothingEnabled = true
    sc.clearRect(0, 0, sw, sh)
    sc.drawImage(base, 0, 0, sw, sh)
    const lv = document.createElement('canvas')
    lv.width = base.width; lv.height = base.height
    const lc = lv.getContext('2d')
    lc.imageSmoothingEnabled = false
    lc.drawImage(small, 0, 0, sw, sh, 0, 0, sw * b * dpr, sh * b * dpr)
    out[b] = lv
  }
  return out
}

// Sharpen from blocks to crisp, cross-fading between neighbouring stages so there are no hard jumps.
function drawResolve(ctx, levels, x, y, w, h, block, alpha) {
  if (!levels || alpha <= 0.003) return
  const lv = clamp(Math.log2(Math.max(1, block)), 0, 5)
  const i = Math.floor(lv), f = lv - i
  const fine = levels[Math.pow(2, i)]
  const coarse = i < 5 ? levels[Math.pow(2, i + 1)] : null
  if (coarse && f > 0.003) { ctx.globalAlpha = alpha * f; ctx.drawImage(coarse, x, y, w, h) }
  ctx.globalAlpha = alpha * Math.min(1, (1 - f) * 1.6)
  ctx.drawImage(fine, x, y, w, h)
  ctx.globalAlpha = 1
}

// Brand intro: the Accel mark assembles out of loose grain, sharpens from blocks into the
// finished logo, the wordmark resolves the same way, then it breaks back into grain and the curtain lifts.
export default function Preloader({ onDone }) {
  const ref = useRef(null)
  const cvs = useRef(null)
  const num = useRef(null)
  const [gone, setGone] = useState(false)

  useGSAP(() => {
    if (prefersReducedMotion() || document.documentElement.classList.contains('no-intro')) { setGone(true); onDone(); return }
    try { sessionStorage.setItem('accel-intro', '1') } catch { /* private mode */ }
    const root = document.documentElement
    // pl-cover: the page behind isn't painted; pl-active: the hero's own canvas waits.
    root.classList.add('pl-cover', 'pl-active')
    stopScroll(true)
    window.scrollTo(0, 0)
    // While the intro runs, a slow frame slows the animation down instead of making it skip ahead.
    gsap.ticker.lagSmoothing(100, 33)

    const el = ref.current
    const canvas = cvs.current
    const ctx = canvas.getContext('2d')
    const s = { grain: 0, glow: 0, dots: 0, dotsA: 1, img: 0, blk: 32, word: 0, wblk: 32, out: 0 }
    let markLv = null, wordLv = null, buckets = [], ver = 0, lastKey = ''
    let dead = false, exited = false, tl = null, raf = 0
    const dpr = Math.min(2, window.devicePixelRatio || 1)

    // Layout
    const W = window.innerWidth, H = window.innerHeight
    const small = W < 700
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px'
    const mw = small ? Math.min(W * 0.52, 220) : Math.min(W * 0.2, 270)
    const mh = mw * (575 / 600) // accel-mark.png is 600 × 575
    const fs = small ? 34 : 46
    const gap = small ? 34 : 44
    const mx = (W - mw) / 2, my = Math.max(70, (H - (mh + gap + fs * 1.05)) / 2 - (small ? 26 : 22))
    const wy = my + mh + gap, wh = Math.ceil(fs * 1.25)
    let ww = 0
    const tagEl = el.querySelector('.pl-tag')
    if (tagEl) tagEl.style.top = wy + wh + (small ? 14 : 18) + 'px'

    // Grain and glow are drawn once into cached bitmaps and blitted into the one canvas, which keeps
    // the screen to a single layer (stacked full-screen layers are what made weaker GPUs drop frames).
    const grainBmp = document.createElement('canvas')
    {
      const g = grainBmp
      g.width = Math.round(W * dpr); g.height = Math.round(H * dpr)
      const gc = g.getContext('2d')
      gc.scale(dpr, dpr)
      gc.fillStyle = '#bfe6ff'
      for (let i = 0; i < (small ? 420 : 820); i++) {
        gc.globalAlpha = 0.16 + Math.random() * 0.4
        const r = Math.random() < 0.82 ? 1 : 1.8
        gc.fillRect(W * (1 - Math.pow(Math.random(), 1.9) * 0.95), H * (1 - Math.pow(Math.random(), 1.5) * 0.9), r, r)
      }
    }
    const GR = Math.max(mw * 1.6, 260)
    const glowBmp = document.createElement('canvas')
    {
      glowBmp.width = glowBmp.height = Math.round(GR * 2 * dpr)
      const gc = glowBmp.getContext('2d')
      const c = GR * dpr
      const grad = gc.createRadialGradient(c, c, 0, c, c, c)
      grad.addColorStop(0, 'rgba(47,178,255,0.2)'); grad.addColorStop(1, 'rgba(47,178,255,0)')
      gc.fillStyle = grad; gc.fillRect(0, 0, glowBmp.width, glowBmp.height)
    }
    el.classList.add('is-live')
    gsap.to(s, { grain: 1, duration: 1.4, ease: 'power1.out' })

    const buildMark = async () => {
      const img = await loadImage(asset('brand/accel-mark.png'))
      if (dead || !img) return
      const base = document.createElement('canvas')
      base.width = Math.round(mw * dpr); base.height = Math.round(mh * dpr)
      const mc = base.getContext('2d')
      mc.drawImage(img, 0, 0, base.width, base.height)
      const id = mc.getImageData(0, 0, base.width, base.height)
      // Brighten so the blues read on the dark curtain.
      for (let i = 0; i < id.data.length; i += 4) {
        id.data[i] = Math.min(255, id.data[i] * 1.35 + 14)
        id.data[i + 1] = Math.min(255, id.data[i + 1] * 1.35 + 22)
        id.data[i + 2] = Math.min(255, id.data[i + 2] * 1.2 + 24)
      }
      mc.putImageData(id, 0, 0)

      // Sample the mark into a stipple of small squares, grouped by colour so each frame
      // sets a colour a few dozen times instead of thousands.
      const step = small ? 3.2 : 3.4
      const groups = new Map()
      const q = (v) => Math.min(255, Math.round(v / 20) * 20)
      for (let yy = step / 2; yy < mh; yy += step) {
        for (let xx = step / 2; xx < mw; xx += step) {
          const o = (Math.round(yy * dpr) * base.width + Math.round(xx * dpr)) * 4
          if (id.data[o + 3] < 140) continue
          const key = `rgb(${q(id.data[o])},${q(id.data[o + 1])},${q(id.data[o + 2])})`
          if (!groups.has(key)) groups.set(key, [])
          groups.get(key).push({
            tx: mx + xx - step / 2, ty: my + yy - step / 2,
            // Start anywhere on screen, leaning toward the right edge like drifting grain.
            sx: W * (0.35 + Math.random() * 0.85), sy: Math.random() * H, step,
            delay: clamp((xx / mw) * 0.42 + Math.random() * 0.2, 0, 0.6),
            arc: (Math.random() - 0.5) * 70,
          })
        }
      }
      buckets = [...groups.entries()]
      markLv = buildLevels(base, mw, mh, dpr)
      ver++
    }

    const buildWord = async () => {
      const display = getComputedStyle(root).getPropertyValue('--display').trim() || 'sans-serif'
      try { await Promise.race([document.fonts.load(`800 ${fs}px ${display}`), new Promise((r) => setTimeout(r, 400))]) } catch { /* fonts API */ }
      if (dead) return
      const track = fs * 0.22
      const mc = document.createElement('canvas').getContext('2d')
      mc.font = `800 ${fs}px ${display}`
      const widths = WORD.split('').map((c) => mc.measureText(c).width)
      const wordW = Math.ceil(widths.reduce((a, b) => a + b, 0) + track * (WORD.length - 1)) + 4
      const base = document.createElement('canvas')
      base.width = Math.round(wordW * dpr); base.height = Math.round(wh * dpr)
      const c2 = base.getContext('2d')
      c2.scale(dpr, dpr)
      c2.font = `800 ${fs}px ${display}`; c2.fillStyle = '#fff'
      let cx = 2
      WORD.split('').forEach((c, i) => { c2.fillText(c, cx, fs); cx += widths[i] + track })
      wordLv = buildLevels(base, wordW, wh, dpr)
      ww = wordW
      ver++
    }

    const draw = () => {
      // Nothing moved since the last frame: leave the canvas alone.
      const key = `${ver}|${s.grain.toFixed(3)}|${s.glow.toFixed(3)}|${s.dots.toFixed(4)}|${s.dotsA.toFixed(3)}|${s.img.toFixed(3)}|${s.blk.toFixed(3)}|${s.word.toFixed(3)}|${s.wblk.toFixed(3)}|${s.out.toFixed(3)}`
      if (key === lastKey) return
      lastKey = key
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      const outE = s.out * s.out
      const glowA = s.glow * (1 - clamp(s.out * 1.6))
      if (glowA > 0.003) { ctx.globalAlpha = glowA; ctx.drawImage(glowBmp, W / 2 - GR, my + mh / 2 - GR, GR * 2, GR * 2) }
      const grainA = s.grain * (1 - s.out)
      if (grainA > 0.003) { ctx.globalAlpha = grainA; ctx.drawImage(grainBmp, outE * W * 0.14, 0, W, H) }
      ctx.globalAlpha = 1

      if (s.dotsA > 0.01 && s.dots > 0) {
        ctx.globalAlpha = s.dotsA
        for (const [color, list] of buckets) {
          ctx.fillStyle = color
          for (const d of list) {
            const local = clamp((s.dots - d.delay) / 0.4)
            if (local <= 0) continue
            const e = easeOut(local)
            const sz = 1.4 + (d.step - 1.4) * e
            ctx.fillRect(d.sx + (d.tx - d.sx) * e, d.sy + (d.ty - d.sy) * e + Math.sin(local * Math.PI) * d.arc, sz, sz)
          }
        }
        ctx.globalAlpha = 1
      }
      const fade = 1 - clamp(s.out * 3)
      drawResolve(ctx, markLv, mx, my, mw, mh, s.blk, s.img * fade)
      if (ww) drawResolve(ctx, wordLv, (W - ww) / 2, wy, ww, wh, s.wblk, s.word * fade)
    }
    const tick = () => { draw(); raf = requestAnimationFrame(tick) }

    const counter = { v: 0 }
    const count = gsap.to(counter, {
      v: 100, duration: 3.6, ease: 'power1.inOut',
      onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, '0') },
    })
    const bar = gsap.to(el.querySelector('.pl-bar i'), { scaleX: 1, duration: 3.6, ease: 'power1.inOut' })

    let introDone
    const introFinished = new Promise((r) => { introDone = r })
    const startIntro = () => {
      if (dead || tl) return
      el.classList.add('is-on')
      tl = gsap.timeline({ onComplete: () => introDone() })
      tl.to(s, { glow: 1, duration: 1.8, ease: 'power1.inOut' }, 0)
        .to(s, { dots: 1, duration: 1.9, ease: 'power1.inOut' }, 0)
        .to(s, { img: 1, duration: 0.8, ease: 'power1.inOut' }, 1.1)
        .to(s, { blk: 1, duration: 1.4, ease: 'power2.out' }, 1.1)
        .to(s, { dotsA: 0, duration: 0.8, ease: 'power1.inOut' }, 1.4)
        .to(s, { word: 1, duration: 0.6, ease: 'power1.out' }, 1.8)
        .to(s, { wblk: 1, duration: 1.1, ease: 'power2.out' }, 1.8)
        .to(tagEl, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 2.3)
    }

    const loaded = new Promise((res) => {
      if (document.readyState === 'complete') res()
      else window.addEventListener('load', res, { once: true })
      setTimeout(res, 3500)
    })

    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      root.classList.remove('pl-cover', 'pl-active')
      gsap.ticker.lagSmoothing(500, 33)
      stopScroll(false)
      cancelAnimationFrame(raf)
      setGone(true)
    }

    const exit = () => {
      if (exited || dead) return
      exited = true
      root.classList.remove('pl-cover')
      if (tl) tl.progress(1)
      count.progress(1); bar.progress(1)
      s.dotsA = 1; s.dots = 1
      el.classList.add('is-out')
      // 1) The logo breaks back into grain (canvas), 2) then the curtain lifts on the compositor,
      // so the page's own start-up work behind it can't make the lift stutter.
      gsap.timeline()
        .to([tagEl, el.querySelector('.pl-foot')], { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, 0)
        .to(s, { out: 1, duration: 0.85, ease: 'power2.in' }, 0)
        .to(s, { dots: 0, duration: 0.9, ease: 'power2.in' }, 0)
        .add(() => {
          // Let the page render again just before it's uncovered.
          root.classList.remove('pl-active')
          const lift = el.animate(
            [{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(0,${-Math.ceil(H * 1.17)}px,0)` }],
            { duration: 1150, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' },
          )
          // Release the hero once the lift is running, so its start-up lands behind a moving curtain.
          requestAnimationFrame(() => setTimeout(() => onDone(), 0))
          lift.onfinish = finish
          setTimeout(finish, 1800)
        }, 0.8)
    }

    buildMark().catch(() => {})
    buildWord().catch(() => {})
    raf = requestAnimationFrame(tick)
    // Begin the assembly once the page has finished its own start-up work (the grain keeps the
    // screen alive meanwhile), so the first moves aren't fighting it for frames.
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 200))
    loaded.then(() => idle(startIntro, { timeout: 1200 }))
    const kick = setTimeout(startIntro, 3000)

    // During the still hold, let the page behind render again (its one heavy paint happens while
    // nothing on screen is moving), then start the exit once the browser is idle.
    Promise.all([loaded, introFinished]).then(() => {
      if (dead) return
      root.classList.remove('pl-cover')
      requestAnimationFrame(() => requestAnimationFrame(() => idle(() => setTimeout(exit, 150), { timeout: 900 })))
    })
    const failsafe = setTimeout(exit, 8000)
    return () => {
      dead = true
      clearTimeout(failsafe); clearTimeout(kick); cancelAnimationFrame(raf)
      if (tl) tl.kill()
      count.kill(); bar.kill()
      root.classList.remove('pl-cover', 'pl-active')
    }
  }, { scope: ref })

  if (gone) return null
  return (
    <div className="preloader" ref={ref} aria-hidden="true">
      <canvas className="pl-canvas" ref={cvs} />
      <p className="pl-tag">People. Potential. Accelerated.</p>
      <div className="pl-foot">
        <span>HR CONSULTANTS · DUBAI · SINCE 2013</span>
        <span className="pl-bar"><i /></span>
        <b ref={num}>000</b>
      </div>
      <span className="pl-lip" />
    </div>
  )
}
