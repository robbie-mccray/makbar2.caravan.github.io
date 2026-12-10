import type { ReactNode } from 'react'

export type StatementImage = {
  src: string
  alt: string
  /** The file's own pixel size, so the browser reserves space before it loads. */
  width: number
  height: number
}

type StatementProps = {
  /** The large text. Wrap key words in <Statement.Mark> to light them in ember. */
  children: ReactNode
  id?: string
  /**
   * A picture beside the text from 992px, below it on smaller screens. Beside
   * the text it runs a little past the container's right edge, so the text
   * column has room for its footer.
   */
  image?: StatementImage
  /** Shown under the text, e.g. a credential badge. */
  footer?: ReactNode
}

/**
 * Large text that stops the scroll between sections. With an image it splits
 * into two columns: text on the left, the picture on the right.
 */
export function Statement({ children, id, image, footer }: StatementProps) {
  const text = (
    <div className={image ? 'grid justify-items-center gap-8 text-center lg:justify-items-start lg:text-left' : 'grid justify-items-center gap-8 text-center'}>
      <blockquote className="m-0">
        <p
          className={`m-0 text-pretty leading-[1.1] font-display font-medium tracking-[-0.01em] text-white ${
            image
              ? 'text-[length:clamp(2rem,5.6vw,3.6rem)] lg:text-[length:clamp(2.4rem,3.9vw,3.25rem)]'
              : 'text-[length:clamp(2.2rem,5.6vw,4.5rem)]'
          }`}
        >
          {children}
        </p>
      </blockquote>
      {footer}
    </div>
  )

  return (
    <section id={id} className="overflow-x-clip bg-site-panel py-[clamp(4.5rem,11vw,8.5rem)]">
      <div className="site-container">
        {image ? (
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            {text}
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              className="mx-auto h-auto w-full max-w-[720px] lg:mx-0 lg:w-[110%] lg:max-w-none xl:w-[115%]"
            />
          </div>
        ) : (
          text
        )}
      </div>
    </section>
  )
}

/** Highlights a phrase inside a Statement. */
function Mark({ children }: { children: ReactNode }) {
  return <span className="text-site-accent">{children}</span>
}

Statement.Mark = Mark
