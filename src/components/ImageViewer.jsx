import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

// Full-screen image viewer with zoom + pan ("move around") and a close button.
// Works with mouse (wheel to zoom, drag to pan, double-click to toggle) and
// touch (pinch to zoom, one-finger drag to pan). Close with the × button,
// the Esc key, or by tapping the dark area around the photo.
const MIN = 1
const MAX = 5

export default function ImageViewer({ src, alt = '', caption, onClose, onPrev, onNext, counter }) {
  const stageRef = useRef(null)
  const imgRef = useRef(null)
  const [view, setViewState] = useState({ s: 1, x: 0, y: 0 })
  const viewRef = useRef(view)
  const pointers = useRef(new Map()) // active pointers (id -> {x,y})
  const pan = useRef(null) // last position while dragging with one pointer
  const pinch = useRef(null) // two-finger gesture state
  const moved = useRef(false) // did this gesture move (so a click shouldn't close)?

  const setView = (next) => {
    viewRef.current = next
    setViewState(next)
  }

  // Keep the photo from being dragged entirely off-screen.
  const clampView = (s, x, y) => {
    const ns = Math.min(MAX, Math.max(MIN, s))
    const img = imgRef.current
    const stage = stageRef.current
    if (!img || !stage) return { s: ns, x, y }
    const maxX = Math.max(0, (img.offsetWidth * ns - stage.clientWidth) / 2)
    const maxY = Math.max(0, (img.offsetHeight * ns - stage.clientHeight) / 2)
    return {
      s: ns,
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    }
  }

  const centerOf = () => {
    const r = stageRef.current.getBoundingClientRect()
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 }
  }

  // Zoom so the point under (clientX, clientY) stays put.
  const zoomAt = (clientX, clientY, targetScale) => {
    const { cx, cy } = centerOf()
    const px = clientX - cx
    const py = clientY - cy
    const { s, x, y } = viewRef.current
    const ns = Math.min(MAX, Math.max(MIN, targetScale))
    const nx = px - ((px - x) / s) * ns
    const ny = py - ((py - y) / s) * ns
    setView(clampView(ns, nx, ny))
  }

  const zoomFromButton = (factor) => {
    const { cx, cy } = centerOf()
    zoomAt(cx, cy, viewRef.current.s * factor)
  }

  const reset = () => setView({ s: 1, x: 0, y: 0 })

  // Reset the transform whenever a different image is shown.
  useEffect(() => {
    setView({ s: 1, x: 0, y: 0 })
  }, [src])

  // Esc to close, arrows to step between photos, + lock background scroll.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && onNext) onNext()
      else if (e.key === 'ArrowLeft' && onPrev) onPrev()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, onPrev, onNext])

  // Mouse wheel zoom (native listener so we can preventDefault the page scroll).
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const onWheel = (e) => {
      e.preventDefault()
      const factor = e.deltaY < 0 ? 1.2 : 1 / 1.2
      zoomAt(e.clientX, e.clientY, viewRef.current.s * factor)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onDoubleClick = (e) => {
    e.preventDefault()
    if (viewRef.current.s > 1) reset()
    else zoomAt(e.clientX, e.clientY, 2.5)
  }

  const onPointerDown = (e) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* ignore */
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    moved.current = false
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      pinch.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        midX: (a.x + b.x) / 2,
        midY: (a.y + b.y) / 2,
        start: { ...viewRef.current },
      }
      pan.current = null
    } else {
      pan.current = { x: e.clientX, y: e.clientY }
    }
  }

  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    // Two-finger pinch: zoom around the midpoint and follow it.
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()]
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1
      const midX = (a.x + b.x) / 2
      const midY = (a.y + b.y) / 2
      const { cx, cy } = centerOf()
      const px = midX - cx
      const py = midY - cy
      const start = pinch.current.start
      const ns = start.s * (dist / pinch.current.dist)
      const nx = px - ((px - start.x) / start.s) * ns + (midX - pinch.current.midX)
      const ny = py - ((py - start.y) / start.s) * ns + (midY - pinch.current.midY)
      moved.current = true
      setView(clampView(ns, nx, ny))
      return
    }

    // One-finger / mouse drag: pan (only meaningful when zoomed in).
    if (pointers.current.size === 1 && pan.current && viewRef.current.s > 1) {
      const dx = e.clientX - pan.current.x
      const dy = e.clientY - pan.current.y
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved.current = true
      pan.current = { x: e.clientX, y: e.clientY }
      const { s, x, y } = viewRef.current
      setView(clampView(s, x + dx, y + dy))
    }
  }

  const endPointer = (e) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinch.current = null
    if (pointers.current.size === 1) {
      const p = [...pointers.current.values()][0]
      pan.current = { x: p.x, y: p.y }
    } else if (pointers.current.size === 0) {
      pan.current = null
    }
  }

  // Tapping the dark area (not the photo) closes — unless it was a drag.
  const onStageClick = (e) => {
    if (moved.current) return
    if (e.target === stageRef.current) onClose()
  }

  const { s, x, y } = view
  const zoomed = s > 1

  // Render to document.body so the overlay is never trapped inside an ancestor
  // that has a transform / will-change (which would confine position: fixed).
  if (typeof document === 'undefined' || !document.body) return null

  return createPortal(
    <div className="viewer" role="dialog" aria-modal="true" aria-label={caption || alt || 'Photo'}>
      <button
        type="button"
        className="viewer__close"
        aria-label="Close full screen"
        onClick={onClose}
        autoFocus
      >
        ×
      </button>

      {onPrev && !zoomed ? (
        <button
          type="button"
          className="viewer__nav viewer__nav--prev"
          aria-label="Previous photo"
          onClick={onPrev}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" />
          </svg>
        </button>
      ) : null}
      {onNext && !zoomed ? (
        <button
          type="button"
          className="viewer__nav viewer__nav--next"
          aria-label="Next photo"
          onClick={onNext}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      ) : null}

      <div
        className="viewer__stage"
        ref={stageRef}
        onDoubleClick={onDoubleClick}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onClick={onStageClick}
        style={{ cursor: zoomed ? 'grab' : 'zoom-in' }}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className="viewer__img"
          draggable="false"
          style={{ transform: `translate(${x}px, ${y}px) scale(${s})` }}
        />
      </div>

      {caption || counter ? (
        <p className="viewer__caption">
          {caption}
          {caption && counter ? ' · ' : ''}
          {counter}
        </p>
      ) : null}

      <div className="viewer__zoom" role="group" aria-label="Zoom controls">
        <button type="button" aria-label="Zoom out" onClick={() => zoomFromButton(1 / 1.4)}>
          −
        </button>
        <button type="button" onClick={reset} disabled={!zoomed}>
          Reset
        </button>
        <button type="button" aria-label="Zoom in" onClick={() => zoomFromButton(1.4)}>
          +
        </button>
      </div>
    </div>,
    document.body
  )
}
