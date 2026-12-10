export interface Reporte {
  id: number;
  titulo: string;
  descripcion: string;
  tipo: number;
  imagenUrl: string | null;
  lugar: string;
  fechaObjeto: string;
  fechaPublicacion: string;
  estado: number;
  usuarioId: string;
  nombreUsuario: string;
  comunidadId: number;
}