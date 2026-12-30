// Renders a real photo when a `src` is provided, otherwise a tidy
// "photo coming soon" placeholder tile. Used by the hero and gallery so that
// swapping in real images later is just a matter of setting `src` in config.
export default function Photo({ src, alt = '', caption, className = '' }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`photo photo--real ${className}`}
      />
    )
  }

  return (
    <div
      className={`photo photo--placeholder ${className}`}
      role="img"
      aria-label={alt ? `${alt} — photo coming soon` : 'Photo coming soon'}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="photo__icon">
        <path
          fill="currentColor"
          d="M9 3 7.17 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.17L15 3H9zm3 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
        />
      </svg>
      <span className="photo__label">{caption || 'Photo coming soon'}</span>
    </div>
  )
}
