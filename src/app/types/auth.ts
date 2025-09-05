export interface User {
    id: string
    name: string
    email: string
    rol: UserRol
}

export type UserRol = 'admin' | 'employe'