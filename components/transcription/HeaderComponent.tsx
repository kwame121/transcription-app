'use client'
import React from 'react'
import { Button } from '../ui/button'
import { ArrowLeft, Moon, Sun, SunDim } from 'lucide-react'
import { useTheme } from 'next-themes'

interface HeaderComponentProps {
    title?: string
    description?: string
}

const HeaderComponent = ({ title, description }: HeaderComponentProps) => {
    const { setTheme, theme } = useTheme()
    const toggleTheme = (theme: string) => {
        setTheme(theme == 'dark' ? 'light' : 'dark')
    }

    // document.getElementById('header-block')?.addEventListener('click', () => {
    //     console.log('header-block clicked')
    // })
    return (
        <div id={'header-block'} className="w-full flex justify-between p-3">
            <div className="flex items-center flex-row gap-4 ">
                <img
                    className="rounded-full h-[45px] w-[45px] p-1 bg-accent"
                    src={'/images/floralcircle.png'}
                ></img>
                <div className="flex flex-col gap-[0.5px]">
                    <div className="text-xl font-semibold">
                        {title || 'Ayamra Health Systems'}
                    </div>
                    <div className="text-sm text-muted-foreground">
                        {description || 'Transcription Tool'}
                    </div>
                </div>
            </div>
            <div className="flex items-center flex-row gap-2">
                <Button
                    onClick={() => {
                        toggleTheme(theme as string)
                    }}
                    className="rounded-full h-[45px] w-[45px] !p-0 bg-primary-foreground text-bg-primary dark:hover:bg-primary dark:hover:text-primary-foreground hover:bg-white hover:bg-primary-foreground"
                >
                    {theme == 'dark' ? <Sun size={30} /> : <Moon size={18} />}
                </Button>
            </div>
        </div>
    )
}

export default HeaderComponent
