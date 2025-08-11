import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'
import {Layer} from "../../types/layer";

interface LayerStore {
    layers: Layer[]
    setLayers: (layers: Layer[]) => void
    addLayer: (layer?: Partial<Layer>) => void
    updateLayer: (id: string, updates: Partial<Layer>) => void
    removeLayer: (id: string) => void
    clearLayers: () => void
    toggleVisibility: (id: string) => void
}

export const useLayerStore = create<LayerStore>((set) => ({
    layers: [],

    setLayers: (layers) => set({ layers }),

    addLayer: (layer = {}) =>
        set((state) => {
            const id = uuidv4()
            const newLayer: Layer = {
                id,
                name: 'New Layer',
                imageUrl: '',
                visible: false,
                effect: 'fade',
                size: { width: 300, height: 300 },
                position: { x: 0, y: 0 },
                transition: {in: 0, out: 0},
                ...layer,
            }
            // Debug log for all layers after adding the new layer
            console.log('Layers:', [...state.layers, newLayer])
            return { layers: [...state.layers, newLayer] }
        }),

    updateLayer: (id, updates) =>
        set((state) => ({
            layers: state.layers.map((layer) =>
                layer.id === id ? { ...layer, ...updates } : layer
            ),
        })),

    removeLayer: (id) =>
        set((state) => ({
            layers: state.layers.filter((layer) => layer.id !== id),
        })),

    clearLayers: () => set({ layers: [] }),

    toggleVisibility: (id) =>
        set((state) => ({
            layers: state.layers.map((layer) =>
                layer.id === id ? { ...layer, visible: !layer.visible } : layer
            ),
        })),
}))
