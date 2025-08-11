import React from 'react'
import {Effect, Layer} from '../../types/layer'
import {useLayerStore} from "../state/layerStore";
import {Input} from "./ui/Input";

type Props = {
    layer: Layer
}

export const EffectSettings = ({layer}: Props) => {
    const {updateLayer} = useLayerStore()

    const handleCoordChange = (
        axis: 'x' | 'y',
        value: string
    ) => {
        const num = parseInt(value, 10)
        if (isNaN(num)) return
        updateLayer(layer.id, {
            position: {
                ...layer.position,
                [axis]: num,
            },
        })
    }

    return (
        <div className="space-y-2 mt-2">
            <div className="text-sm font-semibold">Effect: {layer.effect}</div>

            <div className="space-y-2">
                <label className="block text-sm font-medium">Effect</label>
                <select
                    value={layer.effect}
                    onChange={(e) =>
                        updateLayer(layer.id, {effect: e.target.value as Effect})
                    }
                    className="border px-2 py-1 rounded text-sm w-full"
                >
                    <option value="cut">Cut</option>
                    <option value="fade">Fade</option>
                    <option value="slide">Slide</option>
                </select>
            </div>

            <div className="flex gap-2">
                {['cut', 'fade'].includes(layer.effect) && (
                    <div className="space-y-2">
                        <div className="font-semibold text-sm">Static Position</div>
                        <div className="flex gap-4">
                            {(['x', 'y'] as const).map((axis) => (
                                <div key={axis} className="flex flex-col text-sm">
                                    <label className="text-xs mb-1">Pos {axis.toUpperCase()}</label>
                                    <Input
                                        type="number"
                                        className="w-20 border px-2 py-1 rounded text-sm"
                                        value={layer.position[axis]}
                                        onChange={(e) => handleCoordChange(axis, e.target.value)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {layer.effect === 'slide' && (
                    <div className="space-y-2">
                        <div className="font-semibold text-sm">Slide From</div>
                        <div className="flex gap-2">
                            <Input
                                type="number"
                                className="w-20 border px-2 py-1 rounded text-sm"
                                value={layer.slideFrom?.x ?? 0}
                                onChange={(e) =>
                                    updateLayer(layer.id, {
                                        slideFrom: {
                                            ...layer.slideFrom,
                                            x: parseInt(e.target.value),
                                            y: layer.slideFrom?.y ?? 0,
                                        },
                                    })
                                }
                            />
                            <Input
                                type="number"
                                className="w-20 border px-2 py-1 rounded text-sm"
                                value={layer.slideFrom?.y ?? 0}
                                onChange={(e) =>
                                    updateLayer(layer.id, {
                                        slideFrom: {
                                            ...layer.slideFrom,
                                            y: parseInt(e.target.value),
                                            x: layer.slideFrom?.x ?? 0,
                                        },
                                    })
                                }
                            />
                        </div>

                        <div className="font-semibold text-sm">Slide To</div>
                        <div className="flex gap-2">
                            <Input
                                type="number"
                                className="w-20 border px-2 py-1 rounded text-sm"
                                value={layer.slideTo?.x ?? 0}
                                onChange={(e) =>
                                    updateLayer(layer.id, {
                                        slideTo: {
                                            ...layer.slideTo,
                                            x: parseInt(e.target.value),
                                            y: layer.slideTo?.y ?? 0,
                                        },
                                    })
                                }
                            />
                            <Input
                                type="number"
                                className="w-20 border px-2 py-1 rounded text-sm"
                                value={layer.slideTo?.y ?? 0}
                                onChange={(e) =>
                                    updateLayer(layer.id, {
                                        slideTo: {
                                            ...layer.slideTo,
                                            y: parseInt(e.target.value),
                                            x: layer.slideTo?.x ?? 0,
                                        },
                                    })
                                }
                            />
                        </div>

                        <div className="font-semibold text-sm">Slide Out</div>
                        <div className="flex gap-2">
                            <Input
                                type="number"
                                className="w-20 border px-2 py-1 rounded text-sm"
                                value={layer.slideOut?.x ?? 0}
                                onChange={(e) =>
                                    updateLayer(layer.id, {
                                        slideOut: {
                                            ...layer.slideOut,
                                            x: parseInt(e.target.value),
                                            y: layer.slideOut?.y ?? 0,
                                        },
                                    })
                                }
                            />
                            <Input
                                type="number"
                                className="w-20 border px-2 py-1 rounded text-sm"
                                value={layer.slideOut?.y ?? 0}
                                onChange={(e) =>
                                    updateLayer(layer.id, {
                                        slideOut: {
                                            ...layer.slideOut,
                                            y: parseInt(e.target.value),
                                            x: layer.slideOut?.x ?? 0,
                                        },
                                    })
                                }
                            />
                        </div>
                    </div>
                )}
                {['fade', 'slide'].includes(layer.effect) && (
                    <div className="space-y-2">
                        <div className="font-semibold text-sm">Transition Duration</div>
                        <div className="flex gap-4">
                            <div className="flex flex-col">
                                <label className="text-xs mb-1">In (сек)</label>
                                <Input
                                    type="number"
                                    min={0}
                                    step={0.1}
                                    className="w-20 border px-2 py-1 rounded text-sm"
                                    value={layer.transition?.in ?? 0.5}
                                    onChange={(e) =>
                                        updateLayer(layer.id, {
                                            transition: {
                                                ...layer.transition,
                                                in: parseFloat(e.target.value),
                                                out: layer.transition?.out ?? 0.5,
                                            },
                                        })
                                    }
                                />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-xs mb-1">Out (сек)</label>
                                <Input
                                    type="number"
                                    min={0}
                                    step={0.1}
                                    className="w-20 border px-2 py-1 rounded text-sm"
                                    value={layer.transition?.out ?? 0.5}
                                    onChange={(e) =>
                                        updateLayer(layer.id, {
                                            transition: {
                                                ...layer.transition,
                                                out: parseFloat(e.target.value),
                                                in: layer.transition?.in ?? 0.5,
                                            },
                                        })
                                    }
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
