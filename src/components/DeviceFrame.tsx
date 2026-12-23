import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export type Device = 'laptop' | 'phone'

/** Écran d'ordinateur ou de téléphone, légèrement en avant de la carte. */
export function DeviceFrame({ device, children }: { device: Device; children: ReactNode }) {
  if (device === 'phone') {
    return (
      <div className="relative h-full aspect-[9/17] rounded-[1.4rem] bg-[#16324f] p-1.5 shadow-[6px_10px_24px_rgba(22,50,79,0.35)] [transform:translateZ(40px)]">
        <div className="relative h-full w-full overflow-hidden rounded-[1.1rem] bg-white">{children}</div>
        <span className="absolute left-1/2 top-2.5 h-1 w-8 -translate-x-1/2 rounded-full bg-[#16324f]" aria-hidden />
      </div>
    )
  }
  return (
    <div className="flex h-full w-full flex-col items-center justify-center [container-type:size] [transform:translateZ(40px)]">
      {/* L'écran prend la plus grande taille 16/10 qui tient dans la carte */}
      <div className="relative aspect-[16/10] w-[min(92cqw,calc((100cqh-10px)*1.6))] rounded-t-xl bg-[#16324f] p-1.5 shadow-[0_10px_28px_rgba(22,50,79,0.3)]">
        <div className="relative h-full w-full overflow-hidden rounded-md bg-white">{children}</div>
      </div>
      <div className="h-2.5 w-[min(100cqw,calc((100cqh-10px)*1.75))] shrink-0 rounded-b-xl bg-gradient-to-b from-[#dbe7f3] to-[#9fb6cc]" aria-hidden />
    </div>
  )
}

/** Illustration pour un projet sans capture : volontairement schématique. */
export function ScreenPlaceholder({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#e6f2fd] to-white" aria-hidden>
      <Icon className="h-1/4 min-h-8 w-auto text-accent" strokeWidth={1.6} />
      <span className="h-1.5 w-2/5 rounded-full bg-accent/25" />
      <span className="h-1.5 w-1/4 rounded-full bg-accent/15" />
    </div>
  )
}
