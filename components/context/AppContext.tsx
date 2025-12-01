'use client'
import { createContext, useContext } from 'react'
import { Transcription } from '@/lib/types'

interface AppContextType {
    transcriptions: Transcription[]
    setTranscription: (transcriptions: Transcription[]) => void
}

export const AppContext = createContext<AppContextType>({
    transcriptions: [],
    setTranscription: (transcription) => {},
})
