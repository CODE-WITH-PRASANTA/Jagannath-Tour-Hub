import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import logo from '../../assets/Jagannath Tour Hub Travel Emblem.png'
import './Loader.css'

const EXIT_TIME = 800 // must match the close animation in Loader.css

const Loader = ({ duration = 1500, onFinish }) => {
  const [isClosing, setIsClosing] = useState(false)
  const [isDone, setIsDone] = useState(false)
  const finishRef = useRef(onFinish)
  finishRef.current = onFinish
  // Progress is written straight to the DOM, so React does not re-render every frame
  const ringRef = useRef(null)
  const percentRef = useRef(null)

  // Hide the whole website (navbar, icons, forms) until the loader starts closing
  useLayoutEffect(() => {
    if (isClosing) return
    document.body.classList.add('Loader-active')
    return () => document.body.classList.remove('Loader-active')
  }, [isClosing])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const previousHtmlOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    let frame
    let exitTimer
    let fallbackTimer
    let cancelled = false
    let start

    const tick = (now) => {
      if (start === undefined) start = now
      const ratio = Math.min((now - start) / duration, 1)
      // ease in and out, so the ring starts and stops gently
      const eased = 0.5 - Math.cos(Math.PI * ratio) / 2

      if (ringRef.current) ringRef.current.style.strokeDashoffset = 100 - eased * 100
      if (percentRef.current) percentRef.current.textContent = `${Math.round(eased * 100)}%`

      if (ratio < 1) {
        frame = requestAnimationFrame(tick)
        return
      }

      setIsClosing(true)
      exitTimer = setTimeout(() => {
        document.body.style.overflow = previousOverflow
        document.documentElement.style.overflow = previousHtmlOverflow
        setIsDone(true)
        finishRef.current?.()
      }, EXIT_TIME)
    }

    // Start counting once the logo is ready (or after 800ms on a slow network)
    const image = new Image()
    image.src = logo
    const fallback = new Promise((resolve) => {
      fallbackTimer = setTimeout(resolve, 800)
    })

    Promise.race([image.decode().catch(() => {}), fallback]).then(() => {
      if (!cancelled) frame = requestAnimationFrame(tick)
    })

    return () => {
      cancelled = true
      clearTimeout(fallbackTimer)
      cancelAnimationFrame(frame)
      clearTimeout(exitTimer)
      document.body.style.overflow = previousOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
    }
  }, [duration])

  if (isDone) return null

  return createPortal(
    <div
      className={`Loader ${isClosing ? 'Loader--closing' : ''}`}
      role="status"
      aria-label="Loading Jagannath Tour Hub"
    >
      <div className="Loader__stage">
        <div className="Loader__halo" />

        <svg className="Loader__ring" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <linearGradient id="LoaderGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f6a21a" />
              <stop offset="50%" stopColor="#c43d0f" />
              <stop offset="100%" stopColor="#10296b" />
            </linearGradient>
          </defs>
          <circle className="Loader__beads" cx="100" cy="100" r="98" />
          <circle className="Loader__track" cx="100" cy="100" r="92" />
          <circle
            ref={ringRef}
            className="Loader__progress"
            cx="100"
            cy="100"
            r="92"
            pathLength="100"
            strokeDashoffset="100"
          />
        </svg>

        <div className="Loader__orbit" aria-hidden="true">
          <span className="Loader__comet" />
          <span className="Loader__pearl" />
        </div>

        <div className="Loader__disc">
          <img className="Loader__logo" src={logo} alt="Jagannath Tour Hub" />
          <span className="Loader__shine" />
        </div>
      </div>

      <div className="Loader__footer" aria-hidden="true">
        <p className="Loader__text">Jai Jagannath</p>
        <p className="Loader__percent" ref={percentRef}>0%</p>
      </div>
    </div>,
    document.body
  )
}

export default Loader