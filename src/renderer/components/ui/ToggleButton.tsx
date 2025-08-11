// import React from 'react'
// import { clsx } from 'clsx'
//
// interface ToggleButtonProps {
//     active: boolean
//     onToggle: () => void
//     children: React.ReactNode
//     className?: string
// }
//
// export const ToggleButton: React.FC<ToggleButtonProps> = ({
//                                                               active,
//                                                               onToggle,
//                                                               children,
//                                                               className,
//                                                           }) => {
//     return (
//         <button
//             type="button"
//             onClick={onToggle}
//             className={clsx(
//                 'p-0.5 rounded-lg text-2xl transition',
//                 active ? 'bg-red-600 text-white' : 'bg-green-600 text-white hover:bg-green-500',
//                 className
//             )}
//         >
//             {children}
//         </button>
//     )
// }

import React from 'react'
import { clsx } from 'clsx'

interface ToggleButtonProps {
    active: boolean
    onToggle: () => void
    className?: string
    children?: React.ReactNode
    activeContent?: React.ReactNode
    inactiveContent?: React.ReactNode
    activeClassName?: string
    inactiveClassName?: string
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    ariaLabel?: string
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({
                                                              active,
                                                              onToggle,
                                                              className = '',
                                                              children,
                                                              activeContent,
                                                              inactiveContent,
                                                              activeClassName,
                                                              inactiveClassName,
                                                              type = 'button',
                                                              disabled = false,

                                                          }) => {
    return (
        <button
            type={type}
            onClick={onToggle}
            disabled={disabled}
            aria-pressed={active}
            className={clsx(
                // 'rounded-lg transition focus:outline-none focus:ring-2 focus:ring-offset-2',
                'flex items-center justify-center',
                active ? activeClassName:inactiveClassName,
                disabled && 'opacity-50 cursor-not-allowed',
                className
            )}
        >
            {children ?? (active ? activeContent : inactiveContent)}
        </button>
    )
}
