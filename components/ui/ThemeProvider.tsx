'use client'
import * as React from 'react'
import { ThemeProvider as NextThemesProvider, ThemeProviderProps } from 'next-themes'

export const ThemeProvider = ({ children, ...props }: { children: React.ReactNode, props:ThemeProviderProps }) => {
    return <NextThemesProvider attribute="class" {...props}>{children}</NextThemesProvider>
}