export type Rol = 'admin' | 'cliente';
export type EstadoTurno = 'Pendiente' | 'Confirmado' | 'Cancelado';
export type DiaSemana = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes';

export interface Especialidad {
  idEspecialidad: number;
  nombre: string;
}

export interface Tratamiento {
  idTratamiento: number;
  nombre: string;
  descripcion: string;
  duracion: number;
  idEspecialidad: number;
  especialidad?: string;
}

export interface Profesional {
  idProfesional: number;
  nombre: string;
  apellido: string;
  imagen: string | null;
  idEspecialidad: number;
  especialidad?: string;
}

export interface Horario {
  idHorario: number;
  idProfesional: number;
  dia_semana: DiaSemana;
  hora_inicio: string;
  hora_fin: string;
}

export interface Cliente {
  idCliente: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
}

export interface Turno {
  idTurno: number;
  fecha: string;
  hora: string;
  estado: EstadoTurno;
  observaciones: string | null;
}

export interface TurnoAdmin extends Turno {
  cliente: string;
  telefono: string;
  profesional: string;
  tratamiento: string;
}

export interface TurnoCliente extends Turno {
  idProfesional: number;
  profesional: string;
  profesionalApellido: string;
  tratamiento: string;
}

export interface Usuario {
  rol: Rol;
  nombre: string;
  apellido?: string;
  email?: string;
  telefono?: string;
}

export interface RespuestaLogin {
  token: string;
  usuario: Usuario;
}

export interface Mensaje {
  mensaje: string;
}
