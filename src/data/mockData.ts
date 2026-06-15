export const USER_PROFILE = {
  name: "Jason Mejia",
  email: "jason.mejia@empresa.com",
};

export type ProjectStatus = 'Activo' | 'Completado' | 'En Pausa';
export type InvoiceStatus = 'Pendiente' | 'Pagada' | 'Vencida';
export type TicketStatus = 'Abierto' | 'En Progreso' | 'Cerrado';
export type TicketPriority = 'Alta' | 'Media' | 'Baja';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  responsible: string;
}

export interface Invoice {
  id: string;
  amount: number;
  date: string;
  status: InvoiceStatus;
  pdfUrl: string;
}

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  projectName: string;
  createdAt: string;
}

export const MOCK_PROJECTS: Project[] = [
  { id: 'PRJ-1', name: 'Rediseño Web', description: 'Renovación de la página principal.', status: 'Activo', progress: 75, dueDate: '2026-07-15', responsible: 'Ana García' },
  { id: 'PRJ-2', name: 'App Móvil iOS', description: 'Desarrollo de aplicación nativa.', status: 'En Pausa', progress: 30, dueDate: '2026-08-20', responsible: 'Luis Torres' },
  { id: 'PRJ-3', name: 'Campaña SEO', description: 'Optimización para motores de búsqueda.', status: 'Activo', progress: 10, dueDate: '2026-10-01', responsible: 'Sofía Ruiz' },
  { id: 'PRJ-4', name: 'Migración a la Nube', description: 'Paso de servidores locales a AWS.', status: 'Completado', progress: 100, dueDate: '2026-05-30', responsible: 'David Gómez' },
];

export const MOCK_INVOICES: Invoice[] = [
  { id: 'INV-1', amount: 1500.00, date: '2026-06-01', status: 'Pagada', pdfUrl: '#' },
  { id: 'INV-2', amount: 850.50, date: '2026-06-10', status: 'Pendiente', pdfUrl: '#' },
  { id: 'INV-3', amount: 3200.00, date: '2026-06-15', status: 'Pendiente', pdfUrl: '#' },
];

export const MOCK_TICKETS: Ticket[] = [
  { id: 'TCK-1', subject: 'Problema de acceso', description: 'No puedo ver el último reporte subido.', status: 'En Progreso', priority: 'Alta', projectName: 'General', createdAt: '2026-06-11T10:00:00Z' },
  { id: 'TCK-2', subject: 'Actualización de logo', description: 'Por favor actualizar el logo en el footer.', status: 'Abierto', priority: 'Baja', projectName: 'Rediseño Web', createdAt: '2026-06-12T09:30:00Z' },
];
