import { contextBridge, ipcRenderer } from 'electron'
import {ProjectSettings} from "../src/types/project";


contextBridge.exposeInMainWorld('electronAPI', {
    onProjectInitialized: (callback: (project: ProjectSettings) => void) => {
        ipcRenderer.on('project-initialized', (_, project) => callback(project))
    },
    createProject: () => ipcRenderer.invoke('create-project'),
    onRequestProjectStateForDelete: (callback: () => void) =>
        ipcRenderer.on('request-project-state-for-delete', callback),
    sendProjectStateForDelete: (state: any) =>
        ipcRenderer.send('project-state-for-delete-response', state),
    saveProject: (payload: { settings: any; layers: any[] }) => ipcRenderer.invoke('project:save', payload),
    onMenuSave: (callback: () => void) => ipcRenderer.on('menu:save', callback),              // ВАЖНО: не оборачиваем
    offMenuSave: (callback: () => void) => ipcRenderer.removeListener('menu:save', callback), // тот же cb, что и в on
    importLayerImage: () => ipcRenderer.invoke('layer:import-image'),
})
