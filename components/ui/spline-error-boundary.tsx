'use client'

import React from 'react'

interface SplineErrorBoundaryProps {
  children: React.ReactNode
  fallback: React.ReactNode
}

interface SplineErrorBoundaryState {
  hasError: boolean
}

export class SplineErrorBoundary extends React.Component<
  SplineErrorBoundaryProps,
  SplineErrorBoundaryState
> {
  constructor(props: SplineErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): SplineErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}
