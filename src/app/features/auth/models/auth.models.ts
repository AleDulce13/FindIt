export interface LoginDto {
  email: string;
  password: string;
  comunidadId?: number;
}

export interface AuthResponse {
  token: string;
  rol: string;
  mensaje?: string;
}