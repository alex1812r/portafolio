import React, { useState, useEffect } from 'react'
import { AudioContext, type AudioContextType } from '../contexts/AudioContext'

interface AudioProviderProps {
  children: React.ReactNode
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const [isAudioEnabled, setIsAudioEnabled] = useState(() => {
    const saved = localStorage.getItem('audio-enabled')
    return saved ? JSON.parse(saved) : true
  })

  const [volume, setVolumeState] = useState(() => {
    const saved = localStorage.getItem('audio-volume')
    return saved ? parseFloat(saved) : 0.5
  })

  const toggleAudio = () => {
    const newValue = !isAudioEnabled
    setIsAudioEnabled(newValue)
    localStorage.setItem('audio-enabled', JSON.stringify(newValue))
  }

  const setVolume = (newVolume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume))
    setVolumeState(clampedVolume)
    localStorage.setItem('audio-volume', clampedVolume.toString())
  }

  useEffect(() => {
    // Aplicar configuración de audio a todos los elementos de audio
    const audioElements = document.querySelectorAll('audio')
    audioElements.forEach(audio => {
      audio.volume = isAudioEnabled ? volume : 0
    })
  }, [isAudioEnabled, volume])

  const contextValue: AudioContextType = {
    isAudioEnabled,
    toggleAudio,
    volume,
    setVolume
  }

  return (
    <AudioContext.Provider value={contextValue}>
      {children}
    </AudioContext.Provider>
  )
}
