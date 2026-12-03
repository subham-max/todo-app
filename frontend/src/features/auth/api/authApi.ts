import type { ApiClient } from '../../../shared/api/apiTypes'
import type {
  LoginCredentials,
  LoginResponse,
  RegisterCredentials,
  RegisterResponse,
} from '../types'

export async function signIn(api: ApiClient, credentials: LoginCredentials) {
  const response = await api.post<LoginResponse>('/auth/login', credentials)

  if (!response.success) {
    throw new Error(response.message || 'Unable to sign in.')
  }

  return response.data
}

export async function register(api: ApiClient, credentials: RegisterCredentials) {
  const response = await api.post<RegisterResponse>('/auth/register', credentials)

  if (!response.success) {
    throw new Error(response.message || 'Unable to create account.')
  }

  return response.data
}
