import { http } from './client'

export interface Folder {
    id: string
    name: string
    parentId: string | null
    userId: string
    createdAt: string
}

export const foldersApi = {
    list: () => http.get<Folder[]>('/folders'),
}
