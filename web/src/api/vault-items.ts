import { http } from './client'

export type VaultItemType = 'login' | 'note' | 'card' | 'file'

export interface VaultItem {
    id: string
    type: VaultItemType
    title: string
    encryptedData: string
    iv: string
    folderId: string | null
    createdAt: string
}

type CreateVaultItemPayload = {
    type: VaultItemType
    title: string
    encryptedData: string
    iv: string
    folderId?: string
}

export const vaultItemsApi = {
    list: () => http.get<VaultItem[]>('/vault-items'),
    create: (payload: CreateVaultItemPayload) => http.post<VaultItem>('/vault-items', payload),
}
