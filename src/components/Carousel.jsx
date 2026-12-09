import React, { useCallback, useEffect, useRef, useState } from 'react'
import { IconChevron } from './Icons.jsx'

/* Carousel generic: slide-uri children, autoplay opțional, respectă reduced-motion */
export default function Carousel({
  children,
  autoplay = true,
  interval = 5000,
  ariaLabel = 'Carusel',
}) {
  const items = React.Children.toArray(children)
  const [index, setIndex] = useState(0)
  const timer = useRef(null)

  const go = useCallback(
    (n) => setIndex((i) => (n < 0 ? items.length - 1 : n >= items.length ? 0 : n)),
    [items.length]
  )
  const next = useCallback(() => go(index + 1), [go, index])
  const prev = useCallback(() => go(index - 1), [go, index])

  useEffect(() => {
    if (!autoplay || items.length <= 1) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    timer.current = setInterval(() => setIndex((i) => (i + 1) % items.length), interval)
    return () => clearInterval(timer.current)
  }, [autoplay, interval, items.length])

  if (items.length === 0) return null

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {items.map((child, i) => (
          <div className="carousel-slide" key={i} aria-hidden={i !== index}>
            {child}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <>
          <button className="carousel-btn prev" onClick={prev} aria-label="Anteriorul">
            <IconChevron style={{ transform: 'rotate(180deg)' }} />
          </button>
          <button className="carousel-btn next" onClick={next} aria-label="Următorul">
            <IconChevron />
          </button>
          <div className="carousel-dots" role="tablist">
            {items.map((_, i) => (
              <button
                key={i}
                className={i === index ? 'is-active' : ''}
                onClick={() => go(i)}
                aria-label={`Slide ${i + 1}`}
                aria-selected={i === index}
                role="tab"
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
