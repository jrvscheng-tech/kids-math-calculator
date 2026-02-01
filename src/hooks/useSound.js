import { useCallback, useRef } from 'react'

// Sound URLs - using base64 encoded simple tones for reliability
const SOUNDS = {
  click: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a4NXrp2oWCkea3eHzsWkLCj+R1eDlqV8OCz6N0OKlUgQAHD+CxuWMFwAAAA==',
  correct: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACAgICAgICAgICAgICAf3hxam1wdXl/hYuRl5ygoqOioJ2ZlI+JhIF+e3l4d3d4eXt9gIKFh4qLjIuKiIaCgH58e3t8fX+BgoOEhISDgoB+fHt7fH5/gYKDhISEg4KAfnx7fH1+gIGCg4ODgoGAfnx7fH1/gIGCgoODgoGAfn18fX5/gIGBgoKCgYB/fn18fX5/gICBgoKBgIB/fn19fn5/gICBgYGAgIB/fn19fn5/gICBgYGAgIB/fn19fn5/gICAgYGAgIB/fn19fn5/',
  wrong: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACAgICAgIBycnJycnJye3t7e3t7e3t7e3t7e3t7e3h4eHh4eHh/f39/f39/f39/f39/f39/f3x8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fH5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+'
}

export function useSound() {
  const audioRefs = useRef({})
  const enabled = useRef(true)

  const playSound = useCallback((type) => {
    if (!enabled.current) return

    try {
      const audio = new Audio(SOUNDS[type] || SOUNDS.click)
      audio.volume = 0.5
      audio.play().catch(() => {
        // Ignore autoplay errors
      })
    } catch (e) {
      // Ignore errors
    }
  }, [])

  const toggleSound = useCallback(() => {
    enabled.current = !enabled.current
    return enabled.current
  }, [])

  return { playSound, toggleSound, soundEnabled: enabled.current }
}
