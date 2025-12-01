import React from 'react'
import { Button } from '../ui/button'
import { Mic, Save, Square } from 'lucide-react'
import { VoiceVisualizer, useVoiceVisualizer } from 'react-voice-visualizer'
import { useTheme } from 'next-themes'
import { blobToBase64 } from '@/lib/utils'
import axios from 'axios'

interface VoiceRecorderProps {
    title?: string
    description?: string
    onSave?: (audio_base64: string) => void
}

interface RecorderControlProps {
    onStart(): void
    onStop(): void
    onSave(): void
}

const RecorderControls = ({
    onStart,
    onStop,
    onSave,
}: RecorderControlProps) => {
    return (
        <div className="flex flex-row items-center justify-center gap-2 p-2 rounded-full bg-muted ">
            <Button
                className="rounded-full h-[48px] w-[48px] p-0 dark:bg-primary-foreground bg-primary-foreground"
                onClick={onStart}
            >
                <Mic className="dark:text-primary  text-primary hover:bg-primary-foreground" />
            </Button>

            <Button
                className="rounded-full h-[48px] w-[48px] p-0 dark:bg-primary-foreground bg-primary-foreground"
                onClick={onStop}
            >
                <Square className="dark:text-primary text-primary hover:bg-primary-foreground" />
            </Button>
        </div>
    )
}

const VoiceRecorderSection = ({
    title,
    description,
    onSave,
}: VoiceRecorderProps) => {
    const { recordedBlob, error, ...props } = useVoiceVisualizer()
    const { theme } = useTheme()

    const loadBase64FromRecording = async (blob: Blob) => {
        try {
            const base64 = await blobToBase64(blob)
            const formattedString = (base64 as string).split(',')[1]
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_BASE_URL}/transcriptions/transcribe`,
                {
                    base64: formattedString,
                }
            )
            console.log(response)
            onSave?.(formattedString)
        } catch (e) {
            console.log(e)
        }
    }

    React.useEffect(() => {
        if (recordedBlob) {
            loadBase64FromRecording(recordedBlob)
        }
    }, [recordedBlob])
    return (
        <div className="w-full h-fit bg-primary-foreground rounded-xl flex flex-col justify-between items-center p-4">
            <div className="mb-5">{title || 'Now Recording'}</div>
            <div className="justify-center">
                <VoiceVisualizer
                    mainContainerClassName="flex flex-col"
                    controls={props}
                    mainBarColor={theme == 'dark' ? '#fff' : '#000'}
                    canvasContainerClassName="flex-1 grow"
                    fullscreen
                    controlButtonsClassName="rounded-full !h-[48px] !w-[48px] p-0 dark:bg-primary-foreground bg-primary-foreground dark:text-black !border-none"
                    // isControlPanelShown={false}
                />
            </div>
            {/* <RecorderControls
                onStart={startRecording}
                onStop={stopRecording}
                onSave={() => {}}
            /> */}
        </div>
    )
}

export default VoiceRecorderSection
