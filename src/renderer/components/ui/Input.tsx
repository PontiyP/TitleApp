import React from 'react'
import clsx from 'clsx'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
    className?: string
    wrapperClassName?: string
}

export const Input: React.FC<InputProps> = ({
                                                label,
                                                error,
                                                className,
                                                wrapperClassName,
                                                ...props
                                            }) => {
    return (
        <div className={clsx('flex flex-col gap-1', wrapperClassName)}>
            {label && <label className="text-sm text-gray-200">{label}</label>}

            <input
                {...props}
                className={clsx(
                    'px-3 py-2 rounded-md border bg-transparent placeholder-gray-400',
                    error ? 'border-red-500' : 'border-gray-600 focus:border-blue-500',
                    className
                )}
            />

            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    )
}
