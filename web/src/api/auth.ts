import type { IUser } from '../types';
import { http } from './client'

export const authApi = {
    login: (payload: { email: string; password: string }) =>
        http.post<{ message: string; user: IUser; encryptionSalt: string }>('/auth/login', payload),
    register: (payload: { name: string; email: string; password: string }) =>
        http.post<{ message: string }>('/auth/register', payload),
    logout: () =>
        http.post<{ message: string }>('/auth/logout'),
    me: () => 
        http.get<IUser>('/auth/me')
}