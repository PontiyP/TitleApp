import React from 'react'
import clsx from 'clsx'

interface ButtonProps {
    children: React.ReactNode
    onClick?: () => void
    className?: string
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
}

export const Button: React.FC<ButtonProps> = ({
                                                  children,
                                                  onClick,
                                                  className = '',
                                                  type = 'button',
                                                  disabled = false,
                                              }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={clsx(
                // 'px-3 py-1.5 ' +
                'rounded-md ' +
                // 'text-sm ' +
                'font-medium bg-gray-900 text-white hover:bg-gray-700 disabled:opacity-50 transition',
                className
            )}
        >
            {children}
        </button>
    )
}
