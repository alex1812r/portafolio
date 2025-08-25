import { useContext } from 'react'
import { AudioContext } from '../contexts/AudioContext'

export const useAudioContext = () => {
  const context = useContext(AudioContext)
  if (context === undefined) {
    throw new Error('useAudioContext must be used within an AudioProvider')
  }
  return context
}
