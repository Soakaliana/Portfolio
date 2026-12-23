'use client'

import { Component, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useMediaQuery } from './useMediaQuery'

function supportsWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

/** Si la 3D échoue (chargement ou rendu), le contenu de secours reste affiché. */
export class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

/** Cycle de vie d'une scène 3D : démarrage différé à l'approche de l'écran, pause hors écran, secours. */
export function useScene() {
  const container = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [ready, setReady] = useState(false)
  const simplified = useMediaQuery('(max-width: 1023px)')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    if (!container.current) return
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        nearObserver.disconnect()
      },
      { rootMargin: '400px' },
    )
    const visibleObserver = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    nearObserver.observe(container.current)
    visibleObserver.observe(container.current)
    return () => {
      nearObserver.disconnect()
      visibleObserver.disconnect()
    }
  }, [])

  // La 3D ne démarre qu'une fois la page affichée et le navigateur disponible.
  useEffect(() => {
    if (!near) return
    const start = () => setEnabled(supportsWebGL())
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 2000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(start, 400)
    return () => clearTimeout(id)
  }, [near])

  const onReady = useCallback(() => setReady(true), [])
  const onLost = useCallback(() => {
    setReady(false)
    setEnabled(false)
  }, [])

  return { container, enabled, ready, visible, simplified, animated: !reducedMotion, onReady, onLost }
}
