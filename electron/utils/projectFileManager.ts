import * as fs from 'fs'
import * as path from 'path'
import {ProjectSettings} from "../../src/types/project";
import {getConfig, saveConfig} from "./configManager";
import {BASE_DIR, CONFIG_PATH} from "./path";


export function listProjects(): string[] {
    // Убедимся, что базовая папка существует
    if (!fs.existsSync(BASE_DIR)) {
        return []
    }

    // Считываем содержимое папки TitleApp
    return fs
        .readdirSync(BASE_DIR, { withFileTypes: true })
        .filter((entry) => entry.isDirectory()) // оставляем только папки
        .map((entry) => entry.name) // получаем имена папок
}

export function createNewProject() {
    // Получаем список уже существующих проектов
    const projects = listProjects()

    // Базовое имя
    const baseName = 'Untitled_'
    let index = 1

    // Ищем свободный номер
    while (projects.includes(`${baseName}${index}`)) {
        index++
    }

    const projectName = `${baseName}${index}`
    const projectDir = path.join(BASE_DIR, projectName)

    // Создаём папку проекта
    fs.mkdirSync(projectDir, { recursive: true })

    // Создаём папку Media
    const mediaDir = path.join(projectDir, 'Media')
    fs.mkdirSync(mediaDir, { recursive: true })

    // Создаём project.json
    const settingsPath = path.join(projectDir, 'project.json')
    const defaultProject = { name: projectName, layers: [] }
    fs.writeFileSync(settingsPath, JSON.stringify(defaultProject, null, 2))

    console.log(`[Storage] Created new project: ${projectName}`)
    setLastOpenedProject(projectName)
    // Возвращаем проект целиком
    return defaultProject
}

export function getProjectSettings(projectName: string): ProjectSettings | null {
    const settingsPath = path.join(BASE_DIR, projectName, 'project.json')

    if (fs.existsSync(settingsPath)) {
        const raw = fs.readFileSync(settingsPath, 'utf-8')
        try {
            return JSON.parse(raw)
        } catch (e) {
            console.error('[Storage] Ошибка чтения project.json:', e)
            return null
        }
    }

    return null
}

export function initOrGetProject(): ProjectSettings {
    const projects = listProjects()

    // если проектов нет — создаем новый и сразу возвращаем
    if (projects.length === 0) {
        return createNewProject()
    }

    // читаем lastOpenedProject из config.json
    let projectName = null
    if (fs.existsSync(CONFIG_PATH)) {
        try {
            const rawConfig = fs.readFileSync(CONFIG_PATH, 'utf-8')
            const config = JSON.parse(rawConfig)
            if (config.lastOpenedProject && projects.includes(config.lastOpenedProject)) {
                projectName = config.lastOpenedProject
            }
        } catch {
            projectName = null
        }
    }

    // если lastOpenedProject нет или некорректен — используем первый проект
    if (!projectName) {
        projectName = projects[0]
    }

    // читаем настройки
    const settings = getProjectSettings(projectName)

    // если файл поврежден или пуст — создаём дефолтный объект
    return settings ?? { name: projectName, layers: [] }
}

export function deleteProject(projectName: string) {
    const projectPath = path.join(BASE_DIR, projectName)

    if (fs.existsSync(projectPath)) {
        fs.rmSync(projectPath, { recursive: true, force: true })
        console.log(`[Storage] Project deleted: ${projectName}`)
    }

    // Сброс lastOpenedProject, чтобы при следующем запуске создался новый
    const configPath = CONFIG_PATH
    if (fs.existsSync(configPath)) {
        const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'))
        config.lastOpenedProject = null
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2))
    }
}

export function handleProjectDeletion(projectName: string) {
    // Удаляем проект из списка recentProjects в конфиге через getConfig/saveConfig
    const config = getConfig()
    const updatedRecent = (config.recentProjects || []).filter((p: string) => p !== projectName)
    saveConfig({
        ...config,
        recentProjects: updatedRecent
    })

    return updatedRecent
}

export function setLastOpenedProject(projectName: string) {
    const config = getConfig()

    // Обновляем lastOpenedProject
    config.lastOpenedProject = projectName

    // Добавляем в начало recentProjects, убирая дубли
    config.recentProjects = [
        projectName,
        ...config.recentProjects.filter((p: string) => p !== projectName)
    ]

    saveConfig(config)
}

export function getRecentProjects(): string[] {
    const config = getConfig()
    return config.recentProjects || []
}

export function saveProjectSettings(projectName: string, data: ProjectSettings): void {
    const settingsPath = path.join(BASE_DIR, projectName, 'project.json')

    // Ensure directory exists
    fs.mkdirSync(path.dirname(settingsPath), { recursive: true })

    // Optional backup of previous file
    // try {
    //     if (fs.existsSync(settingsPath)) {
    //         const prev = fs.readFileSync(settingsPath, 'utf-8')
    //         const backupName = `project.${Date.now()}.bak.json`
    //         const backupPath = path.join(BASE_DIR, projectName, backupName)
    //         fs.writeFileSync(backupPath, prev, 'utf-8')
    //     }
    // } catch (e) {
    //     console.warn('[Storage] Failed to create backup for project.json:', e)
    // }

    // Write new data
    try {
        fs.writeFileSync(settingsPath, JSON.stringify(data, null, 2), 'utf-8')
        console.log(`[Storage] Saved project: ${projectName}`)
    } catch (e) {
        console.error('[Storage] Failed to write project.json:', e)
        throw e
    }
}
