import React from 'react';

export enum ProjectStatus {
  LEAD = 'Prospecto',
  DESIGN = 'Diseño',
  QUOTATION = 'Presupuesto Enviado',
  ACCEPTED = 'Aceptado',
  PRODUCTION = 'Producción',
  ASSEMBLY = 'Montaje',
  DELIVERED = 'Entregado',
  CANCELLED = 'Cancelado'
}

export interface Project {
  id: string;
  eventName: string; // Feria
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  city: string;
  standSize: number; // m2
  standType: 'Carpintería' | 'Modular' | 'Mixto' | 'Diseño Personalizado';
  budget: number;
  startDate: string; // Fecha inicio feria
  endDate: string; // Fecha fin feria
  assemblyDate: string; // Fecha montaje
  status: ProjectStatus;
  notes: string;
  createdAt: string;
}

export type NewProject = Omit<Project, 'id' | 'createdAt'>;

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  color?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'Admin' | 'Gestor';
  createdAt: string;
}

export type NewUser = Omit<User, 'id' | 'createdAt'>;
