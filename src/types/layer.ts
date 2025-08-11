// export type Effect = 'fade' | 'cut'
//
// export type Layer = {
//     id: string
//     name: string
//     imageUrl: string
//     visible: boolean
//     effect: Effect
//     size: {
//         width: number
//         height: number
//     }
//     in: {
//         x: number
//         y: number
//     }
//     out: {
//         x: number
//         y: number
//     }
// }

// types/layer.ts
export type Effect = 'cut' | 'fade' | 'slide'

export type Layer = {
    id: string
    name: string
    imageUrl: string
    fileName?: string
    visible: boolean
    effect: Effect
    size: { width: number; height: number }
    position: { x: number; y: number }
    transitionDuration?: number

    // Только для slide
    slideFrom?: { x: number; y: number }
    slideTo?: { x: number; y: number }
    slideOut?: { x: number; y: number }

    transition: {
        in: number   // секунды на появление
        out: number  // секунды на исчезновение
    }
}
