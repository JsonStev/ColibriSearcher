import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { MOCK_PROJECTS, MOCK_INVOICES, MOCK_TICKETS } from '../data/mockData';
import { FolderKanban, Receipt, Ticket, CheckCircle2 } from 'lucide-react';

export default function Dashboard() {
  const activeProjects = MOCK_PROJECTS.filter(p => p.status === 'Activo').length;
  const completedProjects = MOCK_PROJECTS.filter(p => p.status === 'Completado').length;
  const pendingInvoices = MOCK_INVOICES.filter(i => i.status === 'Pendiente').length;
  const openTickets = MOCK_TICKETS.filter(t => t.status !== 'Cerrado').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Resumen General</h1>
        <p className="text-gray-500">Bienvenido de vuelta. Aquí está el estado de tus servicios.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Metricas*/}
        <Link to="/proyectos" className="block transition-transform hover:-translate-y-1">
          <Card className="h-full hover:shadow-md hover:border-blue-200 transition-shadow cursor-pointer">
            <CardContent className="p-6 flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                <FolderKanban className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Proyectos Activos</p>
                <h3 className="text-2xl font-bold text-gray-900">{activeProjects}</h3>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/facturas" className="block transition-transform hover:-translate-y-1">
          <Card className="h-full hover:shadow-md hover:border-blue-200 transition-shadow cursor-pointer">
            <CardContent className="p-6 flex items-center">
              <div className="p-3 rounded-full bg-orange-100 text-orange-600 mr-4">
                <Receipt className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Facturas Pendientes</p>
                <h3 className="text-2xl font-bold text-gray-900">{pendingInvoices}</h3>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/tickets" className="block transition-transform hover:-translate-y-1">
          <Card className="h-full hover:shadow-md hover:border-blue-200 transition-shadow cursor-pointer">
            <CardContent className="p-6 flex items-center">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
                <Ticket className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Tickets Abiertos</p>
                <h3 className="text-2xl font-bold text-gray-900">{openTickets}</h3>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/proyectos" className="block transition-transform hover:-translate-y-1">
          <Card className="h-full hover:shadow-md hover:border-blue-200 transition-shadow cursor-pointer">
            <CardContent className="p-6 flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Proy. Terminados</p>
                <h3 className="text-2xl font-bold text-gray-900">{completedProjects}</h3>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Proyectos Recientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_PROJECTS.slice(0, 3).map((project) => (
                <div key={project.id} className="flex justify-between items-center border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-gray-900">{project.name}</p>
                    <p className="text-sm text-gray-500">{project.status}</p>
                  </div>
                  <span className="text-sm font-medium text-gray-600">{project.progress}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Últimos Tickets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_TICKETS.slice(0, 3).map((ticket) => (
                <div key={ticket.id} className="flex flex-col border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <p className="font-medium text-gray-900">{ticket.subject}</p>
                  <p className="text-sm text-gray-500 mt-1">{ticket.status} • Prioridad {ticket.priority} • {new Date(ticket.createdAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
