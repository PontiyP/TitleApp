import * as path from 'path';
import * as os from 'os';

export const BASE_DIR = path.join(os.homedir(), 'Documents', 'TitleApp');
export const CONFIG_PATH = path.join(BASE_DIR, 'config.json');
