import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Page failed to render', error, info)
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div className="flex min-h-[60vh] items-center justify-center px-5 py-20 text-center">
        <div className="max-w-md">
          <p className="text-sm font-medium text-accent-strong">Something went wrong</p>
          <h1 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em]">
            This page didn&rsquo;t load.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Try again, or head back to the home page.
          </p>
          <a
            href="/"
            className="mt-6 inline-flex rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
          >
            Back to home
          </a>
        </div>
      </div>
    )
  }
}
