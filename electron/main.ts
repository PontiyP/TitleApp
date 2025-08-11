import { app, BrowserWindow, Menu, ipcMain, IpcMainInvokeEvent, dialog} from 'electron'
import { join, basename } from 'path'
import { WebSocketServer, WebSocket } from 'ws'
import {
    createNewProject,
    deleteProject,
    getProjectSettings,
    getRecentProjects,
    handleProjectDeletion,
    initOrGetProject,
    setLastOpenedProject,
    saveProjectSettings,
} from "./utils/projectFileManager";
import {ensureConfigFile} from "./utils/configManager";

let win: BrowserWindow | null = null

// Пути к ресурсам
process.env.DIST = join(__dirname, '../dist')
process.env.PUBLIC = app.isPackaged
    ? process.env.DIST
    : join(process.env.DIST, '../public')

const preload = join(__dirname, './preload.js')
const url = process.env.VITE_DEV_SERVER_URL

export function setupAppMenu(currentProjectName : string| null) {
    const isMac = process.platform === 'darwin'

    const recentProjectsMenu = getRecentProjects().map(name => ({
        label: name,
        click: () => {
            const settings = getProjectSettings(name)
            if (!settings) return
            setLastOpenedProject(name) // обновляем историю
            win?.webContents.send('project-initialized', settings)
            setupAppMenu(name) // обновляем меню
        }
    }))

    const template: Electron.MenuItemConstructorOptions[] = []

    if (isMac) {
        app.setName('TitleApp')
        template.push({
            label: app.name,
            submenu: [
                { role: 'about' },
                { type: 'separator' },
                { role: 'quit' }
            ]
        })
    }

    template.push({
        label: 'Project',
        submenu: [
            {
                label: currentProjectName ? `${currentProjectName}` : 'No project',
            },
            {
                label: 'Save',
                accelerator: 'CmdOrCtrl+S',
                click: () => {
                    win?.webContents.send('menu:save')
                }
            },
            {
                label: 'Save as',
                click: () => {
                    // TODO
                }
            },
            {
                label: 'Delete',
                click: () => {
                    if (!win) return
                    // Подтверждение перед удалением
                    dialog.showMessageBox(win, {
                        type: 'warning',
                        buttons: ['Delete', 'Cancel'],
                        defaultId: 1,
                        title: 'Delete Project',
                        message: 'Are you sure you want to delete the current project? This action cannot be undone.'
                    }).then(result => {
                        if (result.response === 0) {
                            // 1. Запрашиваем имя проекта у рендерера
                            win?.webContents.send('request-project-state-for-delete')
                        }
                    })
                }
            },
            { type: 'separator' },
            {
                label: '+ New Project',
                click: () => {
                    const newProject = createNewProject() // возвращает { name, layers }
                    win?.webContents.send('project-initialized', newProject) // уведомляем рендерер
                    setupAppMenu(newProject.name)
                }
            },
            {
                label: 'Open',
                click: async () => {
                    if (!win) return

                    // 1. Открываем диалог выбора папки
                    const result = await dialog.showOpenDialog(win, {
                        properties: ['openDirectory']
                    })

                    if (result.canceled || result.filePaths.length === 0) return

                    const selectedPath = result.filePaths[0]
                    const projectName = basename(selectedPath)

                    // 2. Проверяем наличие project.json
                    const settings = getProjectSettings(projectName)
                    if (!settings) {
                        console.error('[Open Project] project.json не найден в выбранной папке')
                        return
                    }

                    // 3. Обновляем lastOpenedProject
                    setLastOpenedProject(projectName)

                    // 4. Отправляем в рендерер
                    win.webContents.send('project-initialized', settings)
                    setupAppMenu(projectName)
            }},
            {
                label: 'Recent projects',
                submenu: recentProjectsMenu
            },
            { type: 'separator' },
            {
                label: 'Toggle Developer Tools',
                accelerator: 'CmdOrCtrl+Option+I',
                click: () => {
                    win?.webContents.toggleDevTools();
                }
            }
        ]

    })
    win?.setTitle(currentProjectName ?? 'No Project')
    const menu = Menu.buildFromTemplate(template)
    Menu.setApplicationMenu(menu)
}

function createWindow() {
    win = new BrowserWindow({
        width: 800,
        height: 600,
        icon: join(process.env.PUBLIC || '', 'logo.svg'), // <-- исправлено
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            preload
        }
    })

    // win.webContents.openDevTools({ mode: 'detach' })
    if (url) {
        win.loadURL(url)
    } else {
        win.loadFile(join(process.env.DIST || '', 'index.html')) // <-- тоже защитим
    }

    // ✅ WebSocket сервер
    try {
        const wss = new WebSocketServer({ port: 8123 })
        console.log('[WS] WebSocket server started on ws://localhost:8123 ✅')

        wss.on('connection', (socket: WebSocket) => {
            console.log('[WS] Client connected 1 ✅')

            socket.on('message', (message) => {
                console.log('[WS] Received:', message.toString())

                // Рассылаем другим
                wss.clients.forEach((client) => {
                    if (client !== socket && client.readyState === WebSocket.OPEN) {
                        client.send(message)
                    }
                })
            })
        })
    } catch (err) {
        console.error('[WS] WebSocket error:', err)
    }
}

app.whenReady().then(() => {
    ensureConfigFile()
    const currentProject = initOrGetProject()
    createWindow()
    setupAppMenu(currentProject.name)

    if (win) {
        win.webContents.on('did-finish-load', () => {
            win?.webContents.send('project-initialized', currentProject)
            win?.setTitle(currentProject.name)
        })
    }
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})

ipcMain.handle('create-project', (event: IpcMainInvokeEvent) => {
    const newProject = createNewProject()
    event.sender.send('project-initialized', newProject)
    return newProject
})

ipcMain.on('project-state-for-delete-response', (_, state) => {
    if (!state?.name) return
    deleteProject(state.name)
    handleProjectDeletion(state.name)
    setupAppMenu(null)
    win?.webContents.send('project-initialized', null)
})

ipcMain.handle('project:save', async (_event: IpcMainInvokeEvent, payload: { settings: any; layers: any[] }) => {
    try {
        const name = payload?.settings?.name
        if (!name) throw new Error('Cannot save: project name is missing in payload.settings.name')

        // Merge settings and layers into one persisted object
        const data = { ...payload.settings, layers: payload.layers ?? [] }

        console.log('[Main] project:save payload name:', name)
        console.log('[Main] Will write layers count:', Array.isArray(payload?.layers) ? payload.layers.length : 'n/a')
        await saveProjectSettings(name, data)
        setLastOpenedProject(name)
        setupAppMenu(name)

        return { ok: true }
    } catch (err) {
        console.error('[Save Project] Failed to save:', err)
        return { ok: false, error: (err as Error).message }
    }
})
