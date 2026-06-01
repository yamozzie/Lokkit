import type { IUser } from "../types";

const state: { user: IUser | null; masterKey: CryptoKey | null } = {
    user: null,
    masterKey: null,
}

export const session = {
    setUser(user: IUser): void {
        state.user = user;
    },
    getUser(): IUser | null {
        return state.user;
    },
    setMasterKey(masterKey: CryptoKey): void {
        state.masterKey = masterKey;
    },
    getMasterKey(): CryptoKey | null {
        return state.masterKey;
    },
    clear(): void {
        state.user = null
        state.masterKey = null
    },
    isAuthenticated(): boolean {
        return state.user !== null
    }
}