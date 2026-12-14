import { useEffect, useRef } from 'react'

function isAutoplayBlocked(error: unknown) {
  return error instanceof DOMException && error.name === 'NotAllowedError'
}

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.35
    let waitingForGesture = false
    let playbackPending = false

    const removeInteractionListeners = () => {
      window.removeEventListener('pointerdown', retryPlayback)
      window.removeEventListener('keydown', retryPlayback)
    }

    const attemptPlayback = () => {
      if (playbackPending || !audio.paused) {
        if (!audio.paused) removeInteractionListeners()
        return
      }

      playbackPending = true
      void audio.play().then(() => {
        playbackPending = false
        waitingForGesture = false
        removeInteractionListeners()
      }).catch((error: unknown) => {
        playbackPending = false
        if (isAutoplayBlocked(error)) {
          waitingForGesture = true
          return
        }

        waitingForGesture = false
        removeInteractionListeners()
        console.error('Unable to play the Christmas background music.', error)
      })
    }

    function retryPlayback() {
      if (waitingForGesture) attemptPlayback()
    }

    window.addEventListener('pointerdown', retryPlayback)
    window.addEventListener('keydown', retryPlayback)
    attemptPlayback()

    return removeInteractionListeners
  }, [])

  return (
    <audio
      ref={audioRef}
      src="/audio/wewishyouamerrychrismas.mp3"
      autoPlay
      loop
      preload="auto"
      hidden
      onError={(event) => console.error('Unable to load the Christmas background music.', event.currentTarget.error)}
    />
  )
}
