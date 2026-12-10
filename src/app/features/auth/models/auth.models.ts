export interface LoginDto {
  email: string;
  password: string;
  comunidadId?: number;
}

export interface AuthResponse {
  token: string;
  usuarioId: string;
  nombreCompleto: string;
  email: string;
  rol: string;
  comunidadId: number;
}