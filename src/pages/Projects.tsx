import { Card, CardContent } from '../components/ui/Card';
import { MOCK_PROJECTS } from '../data/mockData';
import { Calendar, UserCircle } from 'lucide-react';

export default function Projects() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Activo': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Completado': return 'bg-green-100 text-green-800 border-green-200';
      case 'En Pausa': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Proyectos</h1>
        <p className="text-gray-500">Listado de todos tus proyectos y su estado actual.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {MOCK_PROJECTS.map((project) => (
          <Card key={project.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
                  <span className="text-sm text-gray-500 font-mono mt-1 block">{project.id}</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-6 min-h-[40px]">{project.description}</p>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm font-medium mb-1">
                    <span className="text-gray-700">Progreso general</span>
                    <span className="text-blue-600">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" 
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <UserCircle className="w-4 h-4 text-gray-400" />
                    <span>{project.responsible}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>Vence: {new Date(project.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
