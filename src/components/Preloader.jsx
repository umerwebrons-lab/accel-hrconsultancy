import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { asset } from '../data/content'
import { prefersReducedMotion, stopScroll } from '../hooks/smooth'

const WORD = 'ACCEL'
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const easeOut = (t) => 1 - Math.pow(1 - t, 3)
// Resolve in whole steps (32 → 16 → 8 → 4 → 2 → 1), like a picture sharpening up.
const stepBlock = (b) => Math.max(1, Math.pow(2, Math.round(Math.log2(Math.max(1, b)))))

function loadImage(src) {
  return new Promise((res) => {
    const im = new Image()
    im.onload = () => res(im)
    im.onerror = () => res(null)
    im.src = src
    setTimeout(() => res(im.complete && im.naturalWidth ? im : null), 2500)
  })
}

// Draws `src` blocky: shrink it, then scale it back up without smoothing.
function pixelate(ctx, src, x, y, w, h, block, alpha, scratch) {
  if (alpha <= 0.002) return
  ctx.save()
  ctx.globalAlpha = alpha
  if (block <= 1) {
    ctx.drawImage(src, x, y, w, h)
  } else {
    const sw = Math.max(1, Math.ceil(w / block)), sh = Math.max(1, Math.ceil(h / block))
    scratch.width = sw; scratch.height = sh
    const sc = scratch.getContext('2d')
    sc.clearRect(0, 0, sw, sh)
    sc.imageSmoothingEnabled = true
    sc.drawImage(src, 0, 0, sw, sh)
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(scratch, 0, 0, sw, sh, x, y, sw * block, sh * block)
  }
  ctx.restore()
}

// Brand intro: the Accel mark assembles out of loose grain, sharpens from blocks into the
// finished logo, the wordmark resolves the same way, then everything drifts off and the curtain lifts.
export default function Preloader({ onDone }) {
  const ref = useRef(null)
  const cvs = useRef(null)
  const num = useRef(null)
  const [gone, setGone] = useState(false)

  useGSAP(() => {
    if (prefersReducedMotion() || document.documentElement.classList.contains('no-intro')) { setGone(true); onDone(); return }
    try { sessionStorage.setItem('accel-intro', '1') } catch { /* private mode */ }
    stopScroll(true)
    window.scrollTo(0, 0)

    const canvas = cvs.current
    const ctx = canvas.getContext('2d')
    const scratch = document.createElement('canvas')
    // Animated values, all driven by GSAP.
    const s = { noise: 0, dots: 0, dotsA: 1, img: 0, blk: 36, word: 0, wblk: 26, out: 0 }
    const counter = { v: 0 }
    let layout = null, markBmp = null, wordBmp = null
    const dots = [], noise = []
    let dead = false, exited = false, tl = null, raf = 0
    const dpr = Math.min(2, window.devicePixelRatio || 1)

    // Layout and grain are ready at once, so something moves from the very first frame.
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
    // Loose grain across the page, thicker toward the bottom right.
    for (let i = 0; i < (small ? 380 : 780); i++) {
      noise.push({
        x: W * (1 - Math.pow(Math.random(), 1.9) * 0.95), y: H * (1 - Math.pow(Math.random(), 1.5) * 0.9),
        r: Math.random() < 0.82 ? 1 : 1.8, a: 0.18 + Math.random() * 0.4, k: Math.random(),
      })
    }
    layout = { W, H, mx, my, mw, mh, wx: 0, wy, ww: 0, wh }
    const tagEl = ref.current && ref.current.querySelector('.pl-tag')
    if (tagEl) tagEl.style.top = wy + wh + (small ? 14 : 18) + 'px'

    // The logo and wordmark bitmaps fill in as soon as their assets are ready.
    const buildMark = async () => {
      const img = await loadImage(asset('brand/accel-mark.png'))
      if (dead) return
      // Mark bitmap, brightened so the blues read on the dark curtain.
      if (img) {
        markBmp = document.createElement('canvas')
        markBmp.width = Math.round(mw * dpr); markBmp.height = Math.round(mh * dpr)
        const mc = markBmp.getContext('2d')
        mc.drawImage(img, 0, 0, markBmp.width, markBmp.height)
        const id = mc.getImageData(0, 0, markBmp.width, markBmp.height)
        for (let i = 0; i < id.data.length; i += 4) {
          id.data[i] = Math.min(255, id.data[i] * 1.35 + 14)
          id.data[i + 1] = Math.min(255, id.data[i + 1] * 1.35 + 22)
          id.data[i + 2] = Math.min(255, id.data[i + 2] * 1.2 + 24)
        }
        mc.putImageData(id, 0, 0)

        // Sample the mark into a stipple of small squares.
        const step = small ? 3 : 3.4
        const px = markBmp.width
        for (let yy = step / 2; yy < mh; yy += step) {
          for (let xx = step / 2; xx < mw; xx += step) {
            const ix = Math.round(xx * dpr), iy = Math.round(yy * dpr)
            const o = (iy * px + ix) * 4
            if (id.data[o + 3] < 140) continue
            // Start anywhere on screen, but lean toward the right edge like a drifting grain.
            dots.push({
              tx: mx + xx - step / 2, ty: my + yy - step / 2,
              sx: W * (0.35 + Math.random() * 0.85), sy: Math.random() * H, step,
              delay: clamp((xx / mw) * 0.42 + Math.random() * 0.2, 0, 0.6),
              arc: (Math.random() - 0.5) * 70,
              c: `rgb(${id.data[o]},${id.data[o + 1]},${id.data[o + 2]})`,
            })
          }
        }
      }
    }

    const buildWord = async () => {
      // Wordmark bitmap (manual tracking so it matches the old DOM wordmark).
      const display = getComputedStyle(document.documentElement).getPropertyValue('--display').trim() || 'sans-serif'
      try { await Promise.race([document.fonts.load(`800 ${fs}px ${display}`), new Promise((r) => setTimeout(r, 300))]) } catch { /* fonts API */ }
      const track = fs * 0.22
      const wc = document.createElement('canvas').getContext('2d')
      wc.font = `800 ${fs}px ${display}`
      const widths = WORD.split('').map((c) => wc.measureText(c).width)
      const ww = Math.ceil(widths.reduce((a, b) => a + b, 0) + track * (WORD.length - 1)) + 4
      if (dead) return
      const bmp = document.createElement('canvas')
      bmp.width = Math.round(ww * dpr); bmp.height = Math.round(wh * dpr)
      const c2 = bmp.getContext('2d')
      c2.scale(dpr, dpr)
      c2.font = `800 ${fs}px ${display}`; c2.fillStyle = '#fff'; c2.textBaseline = 'alphabetic'
      let cx = 2
      WORD.split('').forEach((c, i) => { c2.fillText(c, cx, fs); cx += widths[i] + track })
      layout.ww = ww; layout.wx = (W - ww) / 2
      wordBmp = bmp
    }

    const draw = () => {
      if (!layout) return
      const { W, H, mx, my, mw, mh, wx, wy, ww, wh } = layout
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      // Soft light behind the mark.
      const g = ctx.createRadialGradient(W / 2, my + mh / 2, 10, W / 2, my + mh / 2, Math.max(mw * 1.5, 240))
      g.addColorStop(0, 'rgba(47,178,255,0.20)'); g.addColorStop(1, 'rgba(47,178,255,0)')
      ctx.globalAlpha = clamp(s.noise * 0.9 + s.img) * (1 - s.out)
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)

      // Grain
      ctx.fillStyle = '#bfe6ff'
      for (const n of noise) {
        const appear = clamp((s.noise - n.k * 0.6) / 0.4)
        const leave = clamp(s.out * 1.4 - n.k * 0.4)
        if (appear <= 0 || leave >= 1) continue
        ctx.globalAlpha = n.a * appear * (1 - leave)
        ctx.fillRect(n.x + leave * W * 0.35 * (0.4 + n.k), n.y, n.r, n.r)
      }

      // Stipple that assembles into the mark (and breaks apart again on exit).
      if (s.dotsA > 0.01) {
        for (const d of dots) {
          const local = clamp((s.dots - d.delay) / 0.4)
          if (local <= 0) continue
          const e = easeOut(local)
          ctx.globalAlpha = Math.min(1, local * 5) * s.dotsA
          ctx.fillStyle = d.c
          const sz = 1.4 + (d.step - 1.4) * e
          ctx.fillRect(d.sx + (d.tx - d.sx) * e, d.sy + (d.ty - d.sy) * e + Math.sin(local * Math.PI) * d.arc, sz, sz)
        }
      }
      ctx.globalAlpha = 1

      if (markBmp) pixelate(ctx, markBmp, mx, my, mw, mh, stepBlock(s.blk), s.img * (1 - clamp(s.out * 3)), scratch)
      if (wordBmp) pixelate(ctx, wordBmp, wx, wy, ww, wh, stepBlock(s.wblk), s.word * (1 - clamp(s.out * 3)), scratch)
    }
    const tick = () => { draw(); raf = requestAnimationFrame(tick) }

    const startIntro = () => {
      tl = gsap.timeline()
      tl.to(s, { noise: 1, duration: 1.6, ease: 'power1.out' }, 0)
        .to(s, { dots: 1, duration: 1.9, ease: 'power1.inOut' }, 0.15)
        .to(s, { img: 1, duration: 0.7, ease: 'power1.out' }, 1.25)
        .to(s, { blk: 1, duration: 1.35, ease: 'power3.out' }, 1.25)
        .to(s, { dotsA: 0, duration: 0.7, ease: 'power1.in' }, 1.55)
        .to(s, { word: 1, duration: 0.5, ease: 'power1.out' }, 1.95)
        .to(s, { wblk: 1, duration: 1.0, ease: 'power3.out' }, 1.95)
        .to('.pl-tag', { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 2.4)
        .to(counter, {
          v: 100, duration: 3.0, ease: 'power2.inOut',
          onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, '0') },
        }, 0)
        .to('.pl-bar i', { scaleX: 1, duration: 3.0, ease: 'power2.inOut' }, 0)
      return tl
    }

    const exit = () => {
      if (exited) return
      exited = true
      if (tl) tl.progress(1)
      s.dotsA = 1; s.dots = 1
      // The finished logo breaks back into grain and drifts away, then the curtain lifts.
      gsap.timeline()
        .to('.pl-tag, .pl-foot', { autoAlpha: 0, duration: 0.45, ease: 'power2.in' })
        .to(s, { out: 1, duration: 0.9, ease: 'power2.in' }, 0)
        .to(s, { dots: 0, duration: 0.95, ease: 'power2.in' }, 0.05)
        .add(() => onDone(), '-=0.2')
        .to(ref.current, { clipPath: 'ellipse(150% 0% at 50% 0%)', duration: 1.25, ease: 'expo.inOut' }, '-=0.1')
        .add(() => { stopScroll(false); cancelAnimationFrame(raf); setGone(true) })
    }

    const loaded = new Promise((res) => {
      if (document.readyState === 'complete') res()
      else window.addEventListener('load', res, { once: true })
      setTimeout(res, 3500)
    })
    let introDone
    const introFinished = new Promise((r) => { introDone = r })

    buildMark().catch(() => {})
    buildWord().catch(() => {})
    ref.current.classList.add('is-live')
    raf = requestAnimationFrame(tick)
    startIntro().eventCallback('onComplete', () => introDone())
    // Lift once the intro has played and the page's assets are ready; never hold longer than 7s.
    Promise.all([loaded, introFinished]).then(() => { if (!dead) exit() })
    const failsafe = setTimeout(() => { if (!dead) exit() }, 7000)
    return () => { dead = true; clearTimeout(failsafe); cancelAnimationFrame(raf); if (tl) tl.kill() }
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
    </div>
  )
}
