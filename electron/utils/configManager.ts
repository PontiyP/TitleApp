import fs from "fs";
import {BASE_DIR, CONFIG_PATH} from "./path";

export interface AppConfig {
    lastOpenedProject: string | null
    recentProjects: string[]
}

const defaultConfig: AppConfig = {
    lastOpenedProject: null,
    recentProjects: []
}

export function ensureConfigFile() {
    // 1. Проверяем папку
    if (!fs.existsSync(BASE_DIR)) {
        fs.mkdirSync(BASE_DIR, { recursive: true })
        console.log('[Storage] Created base folder:', BASE_DIR)
    }

    // 2. Проверяем файл config.json
    if (!fs.existsSync(CONFIG_PATH)) {
        fs.writeFileSync(CONFIG_PATH, JSON.stringify(defaultConfig, null, 2))
        console.log('[Storage] Created config file:', CONFIG_PATH)
    }
}

export function getConfig(): AppConfig {
    if (!fs.existsSync(CONFIG_PATH)) {
        return defaultConfig
    }
    try {
        return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'))
    } catch {
        return defaultConfig
    }
}

export function saveConfig(config: AppConfig) {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2))
}
