import type { User } from '../shared/types'
import { db } from './db'

let currentUser: User | null = null

export function login(userLogin: string): User | null {
  const user = db
    .prepare(
      `SELECT
         users.id,
         users.login,
         users.last_name || ' ' || users.first_name
           || COALESCE(' ' || users.middle_name, '') AS fullName,
         roles.name AS role
       FROM users
       JOIN roles ON roles.id = users.role_id
       WHERE users.login = ?`
    )
    .get(userLogin.trim()) as unknown as User | undefined

  currentUser = user ? { ...user } : null
  return currentUser
}

export function logout(): void {
  currentUser = null
}

export function getCurrentUser(): User | null {
  return currentUser
}
