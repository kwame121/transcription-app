'use client'
import React from 'react'
import HeaderComponent from './HeaderComponent'
import TranscriptionSection from './TranscriptionSection'
import VoiceRecorderSection from './VoiceRecorderSection'

const TranscriptionComponent = ({ children }: any) => {
    const [audioBase64, setAudioBase64] = React.useState<string | null>(null)
    const handleTranscriptionSave = (base64: string) => {
        setAudioBase64(base64)
    }

    return (
        <div className="w-full h-screen">
            <div className="flex flex-col h-full">
                <HeaderComponent />
                <div className="flex flex-row flex-1 gap-5 p-6 h-[calc(100%-85px)] overflow-auto">
                    <div className="w-4/6">
                        <TranscriptionSection />
                    </div>
                    <div className="w-2/6">
                        <VoiceRecorderSection
                            onSave={handleTranscriptionSave}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TranscriptionComponent
