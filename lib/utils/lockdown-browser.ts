export type ViolationType =
  | 'tab-switch'
  | 'fullscreen-exit'
  | 'right-click'
  | 'copy-paste'
  | 'keyboard-shortcut'

export interface LockdownViolation {
  type: ViolationType
  timestamp: number
  message: string
}

export class LockdownBrowser {
  private violationCallbacks: ((violation: LockdownViolation) => void)[] = []
  private isLocked = false

  // Enter fullscreen
  async enterFullscreen(element?: HTMLElement): Promise<boolean> {
    const elem = element || document.documentElement

    try {
      if (elem.requestFullscreen) {
        await elem.requestFullscreen()
      } else if ((elem as any).webkitRequestFullscreen) {
        // Safari
        await (elem as any).webkitRequestFullscreen()
      } else if ((elem as any).mozRequestFullScreen) {
        // Firefox
        await (elem as any).mozRequestFullScreen()
      } else if ((elem as any).msRequestFullscreen) {
        // IE/Edge
        await (elem as any).msRequestFullscreen()
      }
      return true
    } catch (error) {
      console.error('Failed to enter fullscreen:', error)
      return false
    }
  }

  // Exit fullscreen
  async exitFullscreen(): Promise<void> {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen()
      } else if ((document as any).webkitExitFullscreen) {
        await (document as any).webkitExitFullscreen()
      } else if ((document as any).mozCancelFullScreen) {
        await (document as any).mozCancelFullScreen()
      } else if ((document as any).msExitFullscreen) {
        await (document as any).msExitFullscreen()
      }
    } catch (error) {
      console.error('Failed to exit fullscreen:', error)
    }
  }

  // Check if in fullscreen
  isFullscreen(): boolean {
    return !!(
      document.fullscreenElement ||
      (document as any).webkitFullscreenElement ||
      (document as any).mozFullScreenElement ||
      (document as any).msFullscreenElement
    )
  }

  // Initialize lockdown mode
  initializeLockdown(): void {
    this.isLocked = true

    // Disable right-click
    document.addEventListener('contextmenu', this.handleContextMenu)

    // Disable text selection
    document.body.classList.add('lockdown-mode')

    // Disable copy/paste/cut
    document.addEventListener('copy', this.handleClipboard)
    document.addEventListener('paste', this.handleClipboard)
    document.addEventListener('cut', this.handleClipboard)

    // Disable keyboard shortcuts
    document.addEventListener('keydown', this.handleKeyboard)

    // Detect tab/window switch
    document.addEventListener('visibilitychange', this.handleVisibilityChange)

    // Detect fullscreen exit
    document.addEventListener('fullscreenchange', this.handleFullscreenChange)
    document.addEventListener('webkitfullscreenchange', this.handleFullscreenChange)
    document.addEventListener('mozfullscreenchange', this.handleFullscreenChange)
    document.addEventListener('msfullscreenchange', this.handleFullscreenChange)

    // Disable F11 (fullscreen toggle)
    window.addEventListener('keydown', this.handleF11)
  }

  // Remove lockdown restrictions
  removeLockdown(): void {
    this.isLocked = false

    document.removeEventListener('contextmenu', this.handleContextMenu)
    document.body.classList.remove('lockdown-mode')
    document.removeEventListener('copy', this.handleClipboard)
    document.removeEventListener('paste', this.handleClipboard)
    document.removeEventListener('cut', this.handleClipboard)
    document.removeEventListener('keydown', this.handleKeyboard)
    document.removeEventListener('visibilitychange', this.handleVisibilityChange)
    document.removeEventListener('fullscreenchange', this.handleFullscreenChange)
    document.removeEventListener('webkitfullscreenchange', this.handleFullscreenChange)
    document.removeEventListener('mozfullscreenchange', this.handleFullscreenChange)
    document.removeEventListener('msfullscreenchange', this.handleFullscreenChange)
    window.removeEventListener('keydown', this.handleF11)
  }

  // Event handlers
  private handleContextMenu = (e: MouseEvent) => {
    e.preventDefault()
    this.reportViolation({
      type: 'right-click',
      timestamp: Date.now(),
      message: 'Right-click is disabled during the test'
    })
  }

  private handleClipboard = (e: ClipboardEvent) => {
    e.preventDefault()
    this.reportViolation({
      type: 'copy-paste',
      timestamp: Date.now(),
      message: 'Copy/paste is disabled during the test'
    })
  }

  private handleKeyboard = (e: KeyboardEvent) => {
    // Block common shortcuts
    const blockedKeys = [
      'F12', // DevTools
      'I', // DevTools (Ctrl+Shift+I)
      'J', // Console (Ctrl+Shift+J)
      'C', // Copy (Ctrl+C)
      'V', // Paste (Ctrl+V)
      'X', // Cut (Ctrl+X)
      'A', // Select All (Ctrl+A)
      'P', // Print (Ctrl+P)
      'S', // Save (Ctrl+S)
      'U' // View Source (Ctrl+U)
    ]

    if (
      e.key === 'F12' ||
      ((e.ctrlKey || e.metaKey) && blockedKeys.includes(e.key.toUpperCase())) ||
      (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase()))
    ) {
      e.preventDefault()
      this.reportViolation({
        type: 'keyboard-shortcut',
        timestamp: Date.now(),
        message: 'This keyboard shortcut is disabled during the test'
      })
    }
  }

  private handleVisibilityChange = () => {
    if (document.hidden && this.isLocked) {
      this.reportViolation({
        type: 'tab-switch',
        timestamp: Date.now(),
        message: 'Switching tabs or windows is not allowed during the test'
      })
    }
  }

  private handleFullscreenChange = () => {
    if (!this.isFullscreen() && this.isLocked) {
      this.reportViolation({
        type: 'fullscreen-exit',
        timestamp: Date.now(),
        message: 'Exiting fullscreen mode is not allowed during the test'
      })
    }
  }

  private handleF11 = (e: KeyboardEvent) => {
    if (e.key === 'F11') {
      e.preventDefault()
    }
  }

  // Register violation callback
  onViolation(callback: (violation: LockdownViolation) => void): void {
    this.violationCallbacks.push(callback)
  }

  // Report violation to all listeners
  private reportViolation(violation: LockdownViolation): void {
    this.violationCallbacks.forEach((callback) => callback(violation))
  }

  // Clear all callbacks
  clearCallbacks(): void {
    this.violationCallbacks = []
  }
}

// Singleton instance
export const lockdownBrowser = new LockdownBrowser()
