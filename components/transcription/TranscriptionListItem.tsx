import { Transcription } from '@/lib/types'
import { Languages } from 'lucide-react'
import React from 'react'

const TranscriptionListItem = ({
    title,
    description,
    transcription,
}: Transcription) => {
    return (
        <div className="w-full rounded-xl flex flex-row gap-2 hover:cursor-pointer hover:bg-primary-foreground p-2">
            <div className="rounded-full h-[45px] w-[45px] bg-primary-foreground flex justify-center items-center">
                <Languages className="w-[18px] h-[18px]" />
            </div>
            <div className="flex flex-col ml-1">
                <div className="text-md">{title}</div>
                <div className="text-muted-foreground text-sm">
                    {' '}
                    {description}
                </div>
            </div>
        </div>
    )
}

export default TranscriptionListItem
