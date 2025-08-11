// import React, { useState } from 'react'
// import { useLayerStore } from '../../renderer/state/layerStore'
// import { motion } from 'framer-motion'
// import { Layer } from '../../types/layer'
// import { LayerSettings } from './LayerSettings'
// import {ToggleButton} from "./ui/ToggleButton";
// import {Image, Minus, Settings} from "lucide-react";
// import clsx from "clsx";
// import {Button} from "./ui/Button";
//
// interface Props {
//     layer: Layer
//     index: number
// }
//
// export const LayerItem = ({ layer, index }: Props) => {
//     const { toggleLayerVisibility } = useLayerStore()
//     const [expanded, setExpanded] = useState(false)
//
//     const fileName = layer.fileName
//         ? layer.fileName.replace(/\.png$/i, '').slice(0,10)
//         : 'No file'
//
//     return (
//         <motion.div
//             layout
//             transition={{ duration: 0.3 }}
//             className={clsx(
//                 'rounded-xl shadow bg-gray-900 overflow-hidden',
//                 expanded
//                     ? 'fixed top-0 left-0 w-screen h-screen z-50 p-6 flex gap-4 overflow-auto'
//                     : 'w-40 h-60 p-2 flex'
//             )}
//         >
//             <ToggleButton
//                 active={layer.visible}
//                 onToggle={() => toggleLayerVisibility(layer.id)}
//                 className="w-full h-full flex flex-col items-center justify-center gap-5"
//             >
//                     <div
//                         className="flex flex-col rounded-lg bg-gray-900 w-full h-full justify-between"
//                         onClick={(e) => {e.stopPropagation()}}
//                     >
//                         <span className="font-semibold text-lg text-white">{layer.name} {index + 1}</span>
//                         {/*<span className="text-sm text-gray-600">Effect: {layer.effect}</span>*/}
//                     {layer.imageUrl ?
//                             <img
//                                 src={layer.imageUrl}
//                                 alt="Preview"
//                                 className="w-8/12 object-contain rounded m-auto"
//                             />
//                          :
//                             <Image size="80px" className="text-gray-500 w-full"/>
//                     }
//
//                     <div className="p-1 flex bg-gray-800 rounded-t-md">
//                         <label className="flex-1 m-auto text-gray-200 text-sm border-r border-gray-700">
//                             {fileName}
//                         </label>
//                         <Button
//                             onClick={() => setExpanded((prev) => !prev)}
//                             className="w-6 text-xl text-gray-300 p-1"
//                         >
//                             {expanded ?
//                                 <Minus size="16px" className="m-auto"/>
//                                 :
//                                 <Settings size="16px" className="m-auto"/>
//                             }
//                         </Button>
//                     </div>
//                 </div>
//                 {layer.visible ? 'HIDE' : 'SHOW'}
//             </ToggleButton>
//
//             {expanded && <LayerSettings layer={layer} />}
//         </motion.div>
//     )
// }

// import React, { useState } from 'react'
// import { useLayerStore } from '../../renderer/state/layerStore'
// import { motion } from 'framer-motion'
// import { Layer } from '../../types/layer'
// import { LayerSettings } from './LayerSettings'
// import { ToggleButton } from "./ui/ToggleButton"
// import { Image, Minus, Settings } from "lucide-react"
// import clsx from "clsx"
//
// interface Props {
//     layer: Layer
//     index: number
// }
//
// const MAX_FILENAME_LENGTH = 10
//
// export const LayerItem = ({ layer, index }: Props) => {
//     const { toggleLayerVisibility } = useLayerStore()
//     const [isExpanded, setIsExpanded] = useState(false)
//
//     const displayFileName = layer.fileName
//         ? layer.fileName.replace(/\.png$/i, '').slice(0, MAX_FILENAME_LENGTH)
//         : 'No file'
//
//     const Icon = isExpanded ? Minus : Settings
//
//     return (
//         <motion.div
//             layout
//             transition={{ duration: 0.3 }}
//             className={clsx(
//                 'rounded-xl shadow bg-gray-900 overflow-hidden',
//                 isExpanded
//                     ? 'fixed top-0 left-0 w-screen h-screen z-50 p-6 flex gap-4 overflow-auto'
//                     : 'w-40 h-60 p-2 flex'
//             )}
//         >
//             <ToggleButton
//                 active={layer.visible}
//                 onToggle={() => {
//                     toggleLayerVisibility(layer.id)
//                 }}
//                 className="p-0.5 rounded-lg text-2xl transition
//                 w-full h-full flex flex-col items-center justify-center gap-5"
//                 activeClassName='bg-red-600 text-white'
//                 inactiveClassName='bg-green-600 text-white hover:bg-green-500'
//             >
//                 <div
//                     className="flex flex-col rounded-lg bg-gray-900 w-full h-full justify-between"
//                     onClick={(e) => { e.stopPropagation() }}
//                 >
//                     <span className="font-semibold text-lg text-white">{layer.name} {index + 1}</span>
//
//                     {layer.imageUrl ? (
//                         <img
//                             src={layer.imageUrl}
//                             alt="Preview"
//                             className="w-8/12 object-contain rounded m-auto"
//                         />
//                     ) : (
//                         <Image size="80px" className="text-gray-500 w-full" />
//                     )}
//
//                     <div className="p-1 flex bg-gray-800 rounded-t-md gap-1">
//                         <div className="flex-1 m-auto text-gray-200 text-sm border-r border-gray-700">
//                             {displayFileName}
//                         </div>
//                         <ToggleButton
//                             active={isExpanded}
//                             onToggle={() => setIsExpanded(prev => !prev)}
//                             className="w-6 text-xl text-gray-300 p-1.5 bg-transparent hover:text-gray-400"
//                         >
//                             <Icon size="16px"/>
//                         </ToggleButton>
//                     </div>
//                 </div>
//                 {layer.visible ? 'HIDE' : 'SHOW'}
//             </ToggleButton>
//
//             {isExpanded && <LayerSettings layer={layer} />}
//         </motion.div>
//     )
// }


import React, {useState} from 'react'
import {motion} from 'framer-motion'
import {Layer} from '../../types/layer'
import {LayerSettings} from './LayerSettings'
import {ToggleButton} from "./ui/ToggleButton"
import {Image, Lock, Minus, Settings} from "lucide-react"
import clsx from "clsx"
import {useLayerStore} from "../state/layerStore";
import {useProjectStore} from "../state/projectStore";


interface Props {
    layer: Layer
    index: number
}

const MAX_FILENAME_LENGTH = 10

export const LayerItem = ({layer, index}: Props) => {
    const {toggleVisibility} = useLayerStore()
    const [isExpanded, setIsExpanded] = useState(false)

    const displayFileName = layer.fileName
        ? layer.fileName.replace(/\.png$/i, '').slice(0, MAX_FILENAME_LENGTH)
        : 'No file'

    const Icon = isExpanded ? Minus : Settings

    const handleSaveClick = () => {
        const settings = useProjectStore.getState().currentProject
        const layers = useLayerStore.getState().layers
        window.electronAPI.saveProject({ settings, layers })
    }

    return (
        <motion.div
            layout
            transition={{duration: 0.3}}
            className={clsx(
                'rounded-xl shadow bg-gray-900 overflow-hidden',
                isExpanded
                    ? 'fixed top-0 left-0 w-screen h-screen z-50 p-6 flex gap-4 overflow-auto'
                    : 'w-40 h-60 p-2 flex'
            )}
        >
            <div
                className={clsx(
                    'w-full h-full p-0.5 flex flex-col items-center rounded-lg text-white transition',
                    layer.visible
                        ? 'bg-red-600 '
                        : 'bg-green-600 hover:bg-green-500'
                )}>
                <div
                    className="flex flex-col rounded-lg bg-gray-900 w-full h-3/4 justify-between"
                >
                    <div className="font-semibold text-lg text-white w-full flex px-1.5">
                        <span className="w-1/12 rounded-3xl flex justify-center"><Lock/></span>
                        <span className="w-10/12 flex justify-center">{layer.name}</span>
                        <span className="w-1/12 rounded-3xl flex justify-center"> {index + 1}</span>
                    </div>
                    {layer.imageUrl ? (
                        <img
                            src={layer.imageUrl}
                            alt="Preview"
                            className="w-8/12 object-contain rounded m-auto"
                        />
                    ) : (
                        <Image size="80px" className="text-gray-500 w-full"/>
                    )}

                    <div className="p-1 flex bg-gray-800 rounded-t-md gap-1">
                        <div className="flex-1 m-auto text-gray-200 text-sm border-r border-gray-700">
                            {displayFileName}
                        </div>
                        <ToggleButton
                            active={isExpanded}
                            onToggle={() => {
                                handleSaveClick()
                                setIsExpanded(prev => !prev)
                            }
                        }
                            className="w-6 text-xl text-gray-300 p-1.5 bg-transparent hover:text-gray-400"
                        >
                            <Icon size="16px"/>
                        </ToggleButton>
                    </div>
                </div>
                <ToggleButton
                    active={isExpanded}
                    onToggle={() => {
                        toggleVisibility(layer.id)
                    }}
                    className="w-full h-1/4"
                >
                    {layer.visible ? 'HIDE' : 'SHOW'}
                </ToggleButton>
            </div>
            {isExpanded && <LayerSettings layer={layer}/>}
        </motion.div>
    )
}
