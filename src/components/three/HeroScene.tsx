'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { SceneBoundary, useScene } from './useScene'

const InfraScene = dynamic(() => import('./InfraScene'), { ssr: false })

export default function HeroScene({ label }: { label: string }) {
  const { container, enabled, ready, ...scene } = useScene()

  return (
    <div ref={container} role="img" aria-label={label} className="relative w-full h-[300px] sm:h-[400px] lg:h-[540px]">
      <Image
        src="/infra-3d.webp"
        alt=""
        fill
        sizes="(max-width: 1023px) 100vw, 50vw"
        className={`object-contain transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}
      />
      {enabled && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <SceneBoundary onError={scene.onLost}>
            <InfraScene {...scene} />
          </SceneBoundary>
        </div>
      )}
    </div>
  )
}
