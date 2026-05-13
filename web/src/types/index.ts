export interface IUser {
    id: string;
    name: string;
    email: string;
}

export interface IRegisterPayload {
    name: string;
    email: string;
    password: string;
}

export interface ILoginPayload {
    email: string;
    password: string;
}