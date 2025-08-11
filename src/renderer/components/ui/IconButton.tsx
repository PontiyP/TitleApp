import React from 'react'
import { clsx } from 'clsx'

interface IconButtonProps {
    icon: React.ReactNode
    onClick?: () => void
    className?: string
    title?: string
}

export const IconButton: React.FC<IconButtonProps> = ({ icon, onClick, className, title }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            title={title}
            className={clsx(
                'p-2 rounded hover:bg-gray-100 active:bg-gray-200 transition',
                'flex items-center justify-center',
                className
            )}
        >
            {icon}
        </button>
    )
}
