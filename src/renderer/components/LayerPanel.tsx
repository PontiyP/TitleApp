// import React from "react";
// import { useLayerStore } from '../state/layerStore'
// import { LayerItem } from './LayerItem'
// import { v4 as uuidv4 } from 'uuid'
// import {Button} from "./ui/Button";
// import {Plus} from "lucide-react";
//
// export const LayerPanel = () => {
//     const layers = useLayerStore((state) => state.layers)
//     const addLayer = useLayerStore((state) => state.addLayer)
//
//     const handleAdd = () => {
//         addLayer({
//             id: uuidv4(),
//             name: 'Layer',
//             imageUrl: '',
//             visible: false,
//             effect: 'fade',
//             size: { width: 400, height: 300 },
//             in: { x: 0, y: 0 },
//             out: { x: 0, y: 0 },
//         })
//     }
//
//     return (
//         <div className="w-full p-4 flex content-start flex-wrap gap-4">
//             {layers.map((layer, index) => (
//                 <LayerItem key={layer.id} layer={layer} index={index}/>
//             ))}
//             <Button
//                 onClick={handleAdd}
//                 className="w-40 h-60 flex flex-col items-center justify-center gap-2 text-xl text-gray-300"
//             >
//                 <Plus className="w-24 h-24 text-gray-500"/>
//                 Add Layer
//             </Button>
//         </div>
//     )
// }

import React from "react"
import { Plus } from "lucide-react"
import { Button } from "./ui/Button"
import {useLayerStore} from "../state/layerStore";
import {LayerItem} from "./LayerItem";

const LAYER_CARD_SIZE = "w-40 h-60"

export const LayerPanel = () => {

    const layers = useLayerStore((state) => state.layers)
    const addLayer = useLayerStore((state) => state.addLayer)

    return (
        <div className="w-full p-4 flex content-start flex-wrap gap-4">
            {layers.map((layer, index) => (
                <LayerItem key={layer.id} layer={layer} index={index}/>
            ))}

            <Button
                onClick={()=>addLayer()}
                className={`${LAYER_CARD_SIZE} flex flex-col items-center justify-center gap-2 text-xl text-gray-300`}
            >
                <Plus size={96} className="text-gray-500" />
                Add Layer
            </Button>
        </div>
    )
}
