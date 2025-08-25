import { createContext, useContext } from 'react'

interface AudioContextType {
  isAudioEnabled: boolean
  toggleAudio: () => void
  volume: number
  setVolume: (volume: number) => void
}

const AudioContext = createContext<AudioContextType | undefined>(undefined)

export const useAudioContext = () => {
  const context = useContext(AudioContext)
  if (context === undefined) {
    throw new Error('useAudioContext must be used within an AudioProvider')
  }
  return context
}

export { AudioContext }
export type { AudioContextType }
