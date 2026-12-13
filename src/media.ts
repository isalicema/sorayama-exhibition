// All gallery routes use fragments, so the project root stays the document URL.
export const media = (path: string) => (import.meta.env?.BASE_URL ?? './') + path.replace(/^\//, '')
