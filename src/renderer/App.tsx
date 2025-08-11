import React, { useEffect } from 'react'
import { useProjectStore } from './state/projectStore'
import {LayerPanel} from "./components/LayerPanel";

function App() {
    const setProject = useProjectStore((state) => state.setProject)

    useEffect(() => {
        window.electronAPI.onProjectInitialized((projectSettings) => {
            console.log('Получены настройки проекта:', projectSettings)
            setProject(projectSettings)
        })
    }, [setProject])

    useEffect(() => {
        window.electronAPI.onRequestProjectStateForDelete(() => {
            const state = useProjectStore.getState().currentProject
            window.electronAPI.sendProjectStateForDelete(state)
        })
    }, [])

    return (
        <div className="min-h-screen bg-gray-800 text-gray-900 flex">
            <LayerPanel />
        </div>
    )
}

export default App
