import React, { useState, useCallback } from 'react'
import { Layer } from '../../types/layer'
import { Input } from './ui/Input'
import { ImportIcon } from 'lucide-react'
import { useLayerStore } from '../state/layerStore'
import { Button } from './ui/Button'
import {EffectSettings} from "./EffectSettings";

type Props = {
    layer: Layer
}

export const LayerSettings = ({ layer }: Props) => {
    // ✅ Точечные селекторы, чтобы не подписывать компонент на весь стор
    const updateLayer = useLayerStore((s) => s.updateLayer)
    const removeLayer = useLayerStore((s) => s.removeLayer)

    const [newName, setNewName] = useState(layer.name)

    // ✅ Реально переименовываем слой (onBlur / Enter)
    const handleRename = useCallback(() => {
        const trimmed = newName.trim()
        if (trimmed && trimmed !== layer.name) {
            updateLayer(layer.id, { name: trimmed })
        }
    }, [newName, layer.id, layer.name, updateLayer])

    // ✅ Загрузка PNG -> dataURL + fileName
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                updateLayer(layer.id, { imageUrl: reader.result, fileName: file.name })
            }
        }
        reader.readAsDataURL(file)
    }

    // ✅ Без NaN и отрицательных значений, передаём целиком новый size
    const handleSizeChange = (dim: 'width' | 'height', value: string) => {
        const v = Number(value)
        const next = Number.isFinite(v) && v >= 0 ? v : layer.size[dim]
        updateLayer(layer.id, {
            size: {
                ...layer.size,
                [dim]: next,
            },
        })
    }

    return (
        <div className="p-2 border-l pl-4 ml-2 flex flex-col gap-2 text-xl text-white">
            {/* Name */}
            <div className="flex items-center justify-between gap-2">
                <label className="whitespace-nowrap">Layer name:</label>
                <Input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    onBlur={handleRename}
                    onKeyDown={(e) => e.key === 'Enter' && handleRename()}
                    className="w-full border px-2 py-1 rounded"
                />
            </div>

            {/* PNG uploader — оставляем один, стилизованный блок */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-white">PNG File</label>
                <label className="flex items-center gap-4">
                    <ImportIcon />
                    <Input
                        type="file"
                        accept="image/png"
                        onChange={handleImageChange}
                        className="block w-full text-sm text-gray-300
              file:mr-4 file:py-2 file:px-4
              file:rounded-md file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-600 file:text-white
              hover:file:bg-blue-700 transition"
                    />
                    {layer.imageUrl && (
                        <span className="text-xs text-gray-400 truncate max-w-[150px]">
              {layer.fileName ?? 'No file selected'}
            </span>
                    )}
                </label>
            </div>

            {/* Size */}
            <div className="space-y-2">
                <div className="font-semibold text-sm">Size (px)</div>
                <div className="flex gap-4">
                    {(['width', 'height'] as const).map((dim) => (
                        <div key={dim} className="flex flex-col text-sm">
                            <label className="text-xs mb-1">{dim.charAt(0).toUpperCase() + dim.slice(1)}</label>
                            <Input
                                type="number"
                                min={0}
                                className="w-20 border px-2 py-1 rounded text-sm"
                                value={layer.size[dim]}
                                onChange={(e) => handleSizeChange(dim, e.target.value)}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <EffectSettings layer={layer} />

            {/* Delete */}
            <div className="pt-2">
                <Button onClick={() => removeLayer(layer.id)} className="text-red-600 text-sm">
                    Delete layer
                </Button>
            </div>
        </div>
    )
}
