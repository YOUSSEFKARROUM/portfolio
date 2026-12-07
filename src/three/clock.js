// Horloge compatible avec THREE.Clock, sans l'avertissement de dépréciation (three r183+).
// @react-three/fiber 9 instancie encore THREE.Clock : vite.config.js remplace cet appel par celle-ci.
export class CompatClock {
  constructor(autoStart = true) {
    this.autoStart = autoStart
    this.startTime = 0
    this.oldTime = 0
    this.elapsedTime = 0
    this.running = false
  }
  start() {
    this.startTime = performance.now()
    this.oldTime = this.startTime
    this.elapsedTime = 0
    this.running = true
  }
  stop() {
    this.getElapsedTime()
    this.running = false
    this.autoStart = false
  }
  getElapsedTime() {
    this.getDelta()
    return this.elapsedTime
  }
  getDelta() {
    let diff = 0
    if (this.autoStart && !this.running) {
      this.start()
      return 0
    }
    if (this.running) {
      const now = performance.now()
      diff = (now - this.oldTime) / 1000
      this.oldTime = now
      this.elapsedTime += diff
    }
    return diff
  }
}
