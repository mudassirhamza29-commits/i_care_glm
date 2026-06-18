import { Component } from 'react'
import { Link } from 'react-router-dom'

/**
 * ErrorBoundary — catches render-time errors and shows a branded error page
 * instead of a raw stack trace. (Requirement: API/render errors show branded pages.)
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('I-Care Services — caught error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-offwhite dark:bg-[#241712] p-6">
          <div className="text-center max-w-lg">
            <span className="eyebrow">Something went wrong</span>
            <h1 className="mt-3 font-heading text-4xl md:text-5xl font-bold text-navy dark:text-white">
              We hit a snag
            </h1>
            <p className="mt-4 text-navy/70 dark:text-white/70">
              An unexpected error occurred while loading this page. This isn't your
              fault — please try reloading, or head back to safety.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold bg-navy text-white hover:bg-navy-light transition-all duration-300 dark:bg-gold dark:text-navy"
              >
                Try again
              </button>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold border-2 border-navy text-navy hover:bg-navy hover:text-white transition-all duration-300 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-navy"
              >
                Back to home
              </Link>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
