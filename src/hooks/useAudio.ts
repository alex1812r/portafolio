import { useCallback, useRef, useEffect } from 'react'

interface AudioConfig {
  volume?: number
  playbackRate?: number
}

export const useAudio = (audioSrc: string, config: AudioConfig = {}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { volume = 0.3, playbackRate = 1.0 } = config

  const play = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.volume = volume
      audioRef.current.playbackRate = playbackRate
      audioRef.current.play().catch(error => {
        console.warn('Audio playback failed:', error)
      })
    }
  }, [volume, playbackRate])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [])

  useEffect(() => {
    // Crear el elemento de audio cuando el componente se monta
    audioRef.current = new Audio(audioSrc)
    audioRef.current.preload = 'auto'
    audioRef.current.volume = volume

    // Cleanup cuando el componente se desmonta
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [audioSrc, volume])

  return {
    play,
    stop,
    audioRef
  }
}

// Hook específico para el sonido de hover
export const useHoverSound = () => {
  return useAudio('/src/sounds/hover_or_tab.wav', { volume: 0.2 })
}

// Hook específico para el sonido de click
export const useClickSound = () => {
  return useAudio('/src/sounds/choose_or_click.wav', { volume: 0.3 })
}
