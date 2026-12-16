import { useSyncExternalStore } from 'react'

let cachedSupport: boolean | null = null

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')

    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

function subscribe() {
  return () => {}
}

function getSnapshot(): boolean {
  if (cachedSupport === null) {
    cachedSupport = detectWebGL()
  }
  return cachedSupport
}

function getServerSnapshot(): null {
  return null
}

export function useWebGLSupport() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
