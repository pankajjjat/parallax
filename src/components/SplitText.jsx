import { Fragment } from 'react'

// Splits text into words that rise in one after another.
// Inside a Reveal it waits for the ancestor's .is-visible class;
// with `load` it plays once on page load instead.
export default function SplitText({
  text,
  stagger = 35,
  delay = 0,
  load = false,
  className = '',
}) {
  const words = String(text).split(/\s+/).filter(Boolean)

  return (
    <span className={`split ${load ? 'split-load' : ''} ${className}`}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="split-mask">
            <span
              className="split-word"
              style={{
                transitionDelay: `${delay + index * stagger}ms`,
                animationDelay: `${delay + index * stagger}ms`,
              }}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}
