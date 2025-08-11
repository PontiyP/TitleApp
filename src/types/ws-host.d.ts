// declare const __WS_HOST__: string
export {}

declare global {
    interface Window {
        __WS_HOST__?: string
    }
    const __WS_HOST__: string
}
