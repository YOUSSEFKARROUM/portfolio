import { Component } from 'react'

// Empêche une erreur de rendu (WebGL indisponible, shader, bug d'une app de l'OS)
// de laisser un écran blanc : on affiche `fallback` à la place.
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    this.props.onError?.(error)
    if (import.meta.env.DEV) console.error(error)
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children
  }
}
