export {}

declare global {
    interface Window {
        electronAPI: {
            onProjectInitialized: (callback: (project: ProjectSettings & { layers: Layer[] }) => void) => void;
            createProject: () => Promise<any>;
            onRequestProjectStateForDelete: (callback: () => void) => void;
            sendProjectStateForDelete: (state: any) => void;
            saveProject: (payload: { settings: any; layers: any[] }) => Promise<{ ok: boolean }>
            onMenuSave: (callback: () => void) => void
            offMenuSave: (callback: () => void) => void
        };
    }
}
