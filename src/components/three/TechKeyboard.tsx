'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import dynamic from 'next/dynamic'
import { SceneBoundary, useScene } from './useScene'

const KeyboardScene = dynamic(() => import('./KeyboardScene'), { ssr: false })

type Tech = { name: string; description: string; icon: ReactNode }

function toImageUrl(svg: SVGElement) {
  const copy = svg.cloneNode(true) as SVGElement
  copy.setAttribute('width', '256')
  copy.setAttribute('height', '256')
  copy.setAttribute('style', `color:${getComputedStyle(svg).color}`)
  return `data:image/svg+xml;utf8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`
}

export default function TechKeyboard({ techs, hint }: { techs: Tech[]; hint: string }) {
  const { container, enabled, ready, ...scene } = useScene()
  const list = useRef<HTMLUListElement>(null)
  const [logos, setLogos] = useState<string[]>([])
  const [active, setActive] = useState<number | null>(null)
  const current = active === null ? null : techs[active]

  // Les logos des touches viennent de la liste ci-dessous, qui sert aussi de version sans 3D.
  useEffect(() => {
    if (!enabled || !list.current) return
    setLogos(Array.from(list.current.querySelectorAll('svg'), toImageUrl))
  }, [enabled])

  return (
    <div className="mx-auto mb-10 max-w-4xl">
      <div ref={container} className="relative h-[230px] sm:h-[340px] lg:h-[400px]">
        <ul
          ref={list}
          className={
            ready
              ? 'sr-only'
              : 'grid h-full grid-cols-6 place-items-center gap-2 rounded-md bg-white p-4 [&_svg]:h-7 [&_svg]:w-7 sm:[&_svg]:h-10 sm:[&_svg]:w-10'
          }
        >
          {techs.map((tech) => (
            <li key={tech.name}>
              {tech.icon}
              <span className="sr-only">{tech.name}</span>
            </li>
          ))}
        </ul>
        {enabled && logos.length > 0 && (
          <div aria-hidden className={`absolute inset-0 transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}>
            <SceneBoundary onError={scene.onLost}>
              <KeyboardScene {...scene} logos={logos} active={active} onActivate={setActive} />
            </SceneBoundary>
          </div>
        )}
      </div>
      {ready && (
        <p aria-hidden className="mt-2 min-h-12 text-base text-black/60">
          {current ? (
            <>
              <span className="font-bold text-black">{current.name}</span>
              <span className="block text-sm">{current.description}</span>
            </>
          ) : (
            hint
          )}
        </p>
      )}
    </div>
  )
}
