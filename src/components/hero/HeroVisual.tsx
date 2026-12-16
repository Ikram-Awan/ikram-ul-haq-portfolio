import { Component, lazy, Suspense, useState, type ErrorInfo, type ReactNode } from 'react'
import { useWebGLSupport } from '../../hooks/useWebGLSupport'
import { HeroVisualFallback } from './HeroVisualFallback'

const ProductCoreScene = lazy(() => import('./three/ProductCoreScene'))

interface SceneErrorBoundaryProps {
  children: ReactNode
  fallback: ReactNode
}

interface SceneErrorBoundaryState {
  hasError: boolean
}

class SceneErrorBoundary extends Component<SceneErrorBoundaryProps, SceneErrorBoundaryState> {
  state: SceneErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.warn('3D hero scene unavailable, showing SVG fallback:', error, info)
    }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

export function HeroVisual() {
  const webglSupported = useWebGLSupport()
  const [contextLost, setContextLost] = useState(false)

  if (webglSupported === false || contextLost) {
    return <HeroVisualFallback />
  }

  if (webglSupported === null) {
    return (
      <div className="relative flex aspect-square w-full max-w-105 items-center justify-center lg:max-w-none">
        <HeroVisualFallback />
      </div>
    )
  }

  return (
    <div
      className="relative aspect-square w-full max-w-105 lg:max-w-none"
      role="img"
      aria-label="Interactive 3D model of a central product core connected to discovery, requirements, design, engineering and outcomes"
    >
      <div aria-hidden="true" className="size-full">
        <SceneErrorBoundary fallback={<HeroVisualFallback />}>
          <Suspense fallback={<HeroVisualFallback />}>
            <ProductCoreScene onContextLost={() => setContextLost(true)} />
          </Suspense>
        </SceneErrorBoundary>
      </div>
    </div>
  )
}
