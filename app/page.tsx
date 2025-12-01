'use client'
import Image from 'next/image'
import TranscriptionComponent from '@/components/transcription/TranscriptionComponent'
import { AppContext } from '@/components/context/AppContext'
import * as React from 'react'
import { Transcription } from '@/lib/types'

export default function Home() {
    const [transcriptions, setTranscriptions] = React.useState<Transcription[]>(
        [
            {
                title: 'Transcription 1',
                description: "Patient One's transcription",
                transcription: 'The subject reported having a headache',
            },
            {
                title: 'Transcription 2',
                description: "Patient One's transcription",
                transcription: 'The subject reported having a headache',
            },
            {
                title: 'Transcription 2',
                description: "Patient One's transcription",
                transcription: 'The subject reported having a headache',
            },
            {
                title: 'Transcription 2',
                description: "Patient One's transcription",
                transcription: 'The subject reported having a headache',
            },
            {
                title: 'Transcription 2',
                description: "Patient One's transcription",
                transcription: 'The subject reported having a headache',
            },
        ]
    )
    return (
        <AppContext.Provider
            value={{
                transcriptions: transcriptions,
                setTranscription: setTranscriptions,
            }}
        >
            <TranscriptionComponent />
        </AppContext.Provider>
    )
}
