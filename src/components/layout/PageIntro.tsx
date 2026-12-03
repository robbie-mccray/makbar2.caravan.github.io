import type { ReactNode } from 'react'

type PageIntroProps = {
  id?: string
  eyebrow?: string
  title: ReactNode
  copy?: string
  /**
   * Two decorative photos behind the intro, side by side from 768px (stacked
   * on phones) with a soft fade where they meet. The text is then centred.
   * Each photo's vehicle should sit towards its right-hand side; the first
   * photo is mirrored so its vehicle moves to the far left.
   */
  images?: { first: string; second: string }
  /** One decorative photo filling the intro, instead of `images`. Text centred. */
  image?: string
}

// A soft shade behind the centred text, darker under the header, and a fade
// into the page at the bottom. Used whenever the intro has a photo.
const photoShade =
  'absolute inset-0 -z-10 bg-[radial-gradient(40%_65%_at_50%_58%,rgb(20_24_26/0.8)_0%,rgb(20_24_26/0.35)_100%),linear-gradient(180deg,rgb(20_24_26/0.6)_0%,transparent_25%,transparent_82%,var(--color-site-panel)_100%)] max-md:bg-[radial-gradient(80%_55%_at_50%_55%,rgb(20_24_26/0.82)_0%,rgb(20_24_26/0.45)_100%),linear-gradient(180deg,rgb(20_24_26/0.6)_0%,transparent_25%,transparent_82%,var(--color-site-panel)_100%)]'

/** Opening band for inner pages (Services, Locations). */
export function PageIntro({ id, eyebrow, title, copy, images, image }: PageIntroProps) {
  const hasPhoto = Boolean(images || image)

  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden border-b border-white/8 bg-[#1a1d20] ${
        hasPhoto ? 'pt-32 pb-20 lg:pt-44 lg:pb-24' : 'pt-28 pb-14 lg:pt-40 lg:pb-16'
      }`}
    >
      {images ? (
        <>
          {/* First photo: the top half on phones, the left half from 768px.
              It runs 60px past the middle so it sits under the whole fade;
              otherwise the dark background shows through as a line. It is
              mirrored, so a vehicle on the photo's right ends up at the
              banner's far left. */}
          <img
            src={images.first}
            alt=""
            decoding="async"
            className="absolute inset-x-0 top-0 -z-20 h-[calc(50%+60px)] w-full -scale-x-100 object-cover object-[87%_center] md:inset-y-0 md:right-auto md:h-full md:w-[calc(50%+60px)]"
          />
          {/* Second photo: starts 60px early and fades in over 120px, so the
              two meet in a soft blend rather than a hard line. */}
          <img
            src={images.second}
            alt=""
            decoding="async"
            className="absolute inset-x-0 bottom-0 -z-20 h-[calc(50%+60px)] w-full object-cover object-[96%_center] [mask-image:linear-gradient(180deg,transparent_0,#000_120px)] md:inset-y-0 md:right-0 md:left-auto md:h-full md:w-[calc(50%+60px)] md:[mask-image:linear-gradient(90deg,transparent_0,#000_120px)]"
          />
          <div className={photoShade} aria-hidden="true" />
        </>
      ) : image ? (
        <>
          <img src={image} alt="" decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-[center_20%]" />
          <div className={photoShade} aria-hidden="true" />
        </>
      ) : (
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_10%_120%,rgb(242_145_58/0.2)_0%,transparent_60%),radial-gradient(50%_80%_at_95%_0%,rgb(25_135_84/0.25)_0%,transparent_65%)]"
          aria-hidden="true"
        />
      )}
      <div className={`site-container relative ${hasPhoto ? 'flex flex-col items-center text-center' : ''}`}>
        {eyebrow && (
          <p className="mb-4 inline-flex items-center gap-2.5 text-[0.82rem] font-bold tracking-[0.12em] text-site-accent uppercase">
            <span className="h-0.5 w-8 rounded-full bg-site-accent" aria-hidden="true" />
            {eyebrow}
            {hasPhoto && <span className="h-0.5 w-8 rounded-full bg-site-accent" aria-hidden="true" />}
          </p>
        )}
        <h1
          className={`m-0 text-balance text-[length:clamp(2.3rem,5.2vw,4rem)] leading-[1.02] font-display font-[650] tracking-[-0.015em] ${
            hasPhoto ? 'max-w-[16ch]' : 'max-w-[18ch]'
          }`}
        >
          {title}
        </h1>
        {copy && <p className="mt-5 mb-0 max-w-[58ch] text-[1.1rem] leading-relaxed text-site-soft-text">{copy}</p>}
      </div>
    </section>
  )
}
