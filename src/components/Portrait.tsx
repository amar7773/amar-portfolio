import { useState } from 'react'

/** Your headshot from public/images/profile.jpg, or your initials until it is added. */
export function Portrait() {
  const [ok, setOk] = useState(__HAS_PHOTO__)
  return (
    <div className="rise relative size-24 sm:size-28">
      <div aria-hidden className="absolute -inset-3 rounded-full bg-linear-to-br from-emerald-400/50 to-cyan-400/40 opacity-70 blur-xl" />
      <div className="relative size-full rounded-full bg-linear-to-br from-emerald-300 to-cyan-400 p-[2px]">
        {ok ? (
          <img
            src={`${import.meta.env.BASE_URL}images/profile.jpg`}
            alt="Amar Singh Rathore"
            width={224}
            height={224}
            fetchPriority="high"
            onError={() => setOk(false)}
            className="size-full rounded-full border-3 border-zinc-950 object-cover"
          />
        ) : (
          <div role="img" aria-label="Amar Singh Rathore" className="grid size-full place-items-center rounded-full bg-zinc-950 text-3xl font-semibold text-zinc-50 [font-stretch:115%] sm:text-4xl">AR</div>
        )}
      </div>
    </div>
  )
}
