import React, { useContext } from 'react'
import { Popover, PopoverTrigger, PopoverContent } from '../ui/popover'
import { AccentSwitcherProps, Accent } from '@/lib/types'
import { Accents } from '@/lib/constants'
import { Button } from '../ui/button'
import { AppContext } from '../context/AppContext'
import { FileAudio2Icon } from 'lucide-react'
import { Transcription } from '@/lib/types'
import TranscriptionListItem from './TranscriptionListItem'

const AccentSwitcher = ({
    currentAccent,
    onCurrentAccentChange,
}: AccentSwitcherProps) => {
    return (
        <Popover>
            <PopoverTrigger className="w-fit px-2 flex flex-row items-center gap-2 rounded-full bg-muted p-2 hover:cursor-pointer">
                <img
                    className="w-[28px] h-[28px] object-cover rounded-full"
                    src={currentAccent.flagSrc}
                    alt=""
                />
                <div className="text-sm">{currentAccent.title}</div>
            </PopoverTrigger>
            <PopoverContent className="w-[100px] p-1 flex flex-col gap-2">
                {Accents.map((accent) => {
                    return (
                        <Button
                            className="flex flex-row gap-2 w-full justify-between px-2 rounded-full bg-muted"
                            onClick={() => {
                                onCurrentAccentChange(accent)
                            }}
                        >
                            <img
                                className="w-[28px] h-[28px] object-cover rounded-full"
                                src={accent.flagSrc}
                                alt=""
                            />
                            <div className="text-muted-foreground text-sm">
                                {accent.title}
                            </div>
                        </Button>
                    )
                })}
            </PopoverContent>
        </Popover>
    )
}

const TranscriptionSection = () => {
    const { transcriptions, setTranscription } = useContext(AppContext)
    const [currentTranscription, setCurrentTranscription] = React.useState<
        Transcription | undefined
    >()
    const [currentAccent, setCurrentAccent] = React.useState<Accent>(Accents[0])
    return (
        <div className="w-full h-full bg-primary-foreground rounded-xl flex flex-col p-4">
            <div className="w-full flex justify-between">
                <div className="flex flex-row gap-4 items-center">
                    <div className="rounded-full bg-muted h-[50px] w-[50px] flex items-center justify-center">
                        <FileAudio2Icon />
                    </div>
                    <div className="flex flex-col">
                        <div className="text-md">Live Transcription</div>
                        <div className="text-sm text-muted-foreground">
                            Transcribing...
                        </div>
                    </div>
                </div>

                <div>
                    <AccentSwitcher
                        currentAccent={currentAccent}
                        onCurrentAccentChange={setCurrentAccent}
                    />
                </div>
            </div>

            <div className="w-full flex-1 flex flex-col gap-5 mt-5 min-h-0">
                <div className="w-full h-[250px]  rounded-xl mb-2 overflow-auto">
                    {}
                </div>

                <div className="w-full flex flex-col flex-1 grow  bg-muted rounded-xl p-2 gap-4 overflow-auto ">
                    {transcriptions.map((transcription, index) => {
                        return (
                            <TranscriptionListItem
                                key={`${index}`}
                                {...transcription}
                            />
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default TranscriptionSection
