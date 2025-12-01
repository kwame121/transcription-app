export interface Accent {
    title: string
    flagSrc: string
    id: string
}

export interface AccentSwitcherProps {
    currentAccent: Accent
    onCurrentAccentChange: (accent: Accent) => void
}

export interface Transcription {
    title: string
    description: string
    transcription: string
}
