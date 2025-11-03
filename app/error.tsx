"use client"

import { useEffect } from "react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to console for debugging
    console.error("[v0] Application Error:", error)
    console.error("[v0] Error Message:", error?.message)
    console.error("[v0] Error Stack:", error?.stack)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-4xl font-bold mb-2">Oops!</h1>
        <p className="text-muted-foreground mb-6">Something went wrong. Please try again.</p>

        {/* Show error details in development */}
        {process.env.NODE_ENV === "development" && error?.message && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6 text-left overflow-auto max-h-48">
            <p className="text-sm font-mono text-destructive break-words">{error.message}</p>
            {error.stack && (
              <details className="mt-4">
                <summary className="cursor-pointer text-xs text-muted-foreground">Stack Trace</summary>
                <pre className="mt-2 text-xs overflow-auto whitespace-pre-wrap">{error.stack}</pre>
              </details>
            )}
          </div>
        )}

        <button onClick={reset} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
          Try Again
        </button>
      </div>
    </div>
  )
}
