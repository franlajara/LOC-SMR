import React, { useState } from 'react';
import { Project, ProjectStatus } from '../types';
import { Edit2, MoreVertical, Search, Filter, Calendar, MapPin, Sparkles, Send, Eye, X } from 'lucide-react';
import { generateProjectEmail, analyzeProjectRisks } from '../services/geminiService';

interface ProjectListProps {
  projects: Project[];
  onEdit: (project: Project) => void;
  onStatusChange: (id: string, status: ProjectStatus) => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onEdit, onStatusChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  
  // AI Modal States
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiContent, setAiContent] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiTitle, setAiTitle] = useState('');

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.clientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.eventName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: ProjectStatus) => {
    // Custom colors mapping loosely to status logic using brand palette
    switch (status) {
      case ProjectStatus.LEAD: return 'bg-gray-100 text-gray-700';
      case ProjectStatus.DESIGN: return 'bg-[#DBDFC9] text-[#5e6d58]'; // Sage
      case ProjectStatus.QUOTATION: return 'bg-[#E6C157]/20 text-[#856d25]'; // Mustard light
      case ProjectStatus.ACCEPTED: return 'bg-[#75876E]/20 text-[#75876E]'; // Green light
      case ProjectStatus.PRODUCTION: return 'bg-[#D1AA4E]/20 text-[#8f722e]'; // Gold light
      case ProjectStatus.ASSEMBLY: return 'bg-[#E6C157] text-white'; // Mustard strong
      case ProjectStatus.DELIVERED: return 'bg-[#75876E] text-white'; // Green strong
      case ProjectStatus.CANCELLED: return 'bg-gray-200 text-gray-500';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleGenerateEmail = async (project: Project, type: 'quotation' | 'followup' | 'welcome') => {
    setAiLoading(true);
    setAiTitle(`Generando Email: ${type === 'quotation' ? 'Presupuesto' : type === 'followup' ? 'Seguimiento' : 'Bienvenida'}`);
    setShowAIModal(true);
    setAiContent('');
    
    const content = await generateProjectEmail(project, type);
    setAiContent(content);
    setAiLoading(false);
  };

  const handleAnalyzeRisks = async (project: Project) => {
    setAiLoading(true);
    setAiTitle("Análisis de Riesgos con IA");
    setShowAIModal(true);
    setAiContent('');

    const content = await analyzeProjectRisks(project);
    setAiContent(content);
    setAiLoading(false);
  }

  return (
    <div>
      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Buscar por cliente o evento..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <Filter size={18} className="text-gray-500 mr-2 flex-shrink-0" />
          <select 
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#75876E]"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">Todos los Estados</option>
            {Object.values(ProjectStatus).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Projects Grid/Table */}
      <div className="grid gap-4">
        {filteredProjects.map((project) => (
          <div key={project.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col lg:flex-row justify-between lg:items-center gap-4">
            
            {/* Project Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between lg:justify-start lg:gap-3 mb-2">
                <h3 className="text-lg font-bold text-[#020202]">{project.clientName}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(project.status)} whitespace-nowrap`}>
                  {project.status}
                </span>
              </div>
              <p className="text-gray-600 font-medium mb-1">{project.eventName}</p>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-2">
                <span className="flex items-center gap-1"><MapPin size={14} /> {project.city}</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(project.startDate).toLocaleDateString('es-ES')}</span>
                <span className="flex items-center gap-1 font-medium text-gray-700">{project.standSize} m² • {project.standType}</span>
                <span className="flex items-center gap-1 font-medium text-gray-700">{project.budget.toLocaleString()} €</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 border-t pt-4 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-6 border-gray-100">
               
               {/* AI Actions Dropdown could go here, simplified as buttons for now */}
               <div className="flex gap-1 mr-2">
                  <button 
                    onClick={() => handleAnalyzeRisks(project)}
                    className="p-2 rounded-lg bg-[#DBDFC9] text-[#020202] hover:bg-[#c8cdb5] tooltip"
                    title="Analizar Riesgos (IA)"
                  >
                    <Eye size={18} />
                  </button>
                  <button 
                    onClick={() => handleGenerateEmail(project, 'quotation')}
                    className="p-2 rounded-lg bg-[#E6C157]/20 text-[#856d25] hover:bg-[#E6C157]/40"
                    title="Generar Email Presupuesto (IA)"
                  >
                    <Send size={18} />
                  </button>
               </div>

               <button
                onClick={() => onEdit(project)}
                className="flex items-center px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 text-sm font-medium transition-colors"
              >
                <Edit2 size={16} className="mr-2" />
                Editar
              </button>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                <p className="text-gray-500">No se encontraron proyectos con los filtros actuales.</p>
            </div>
        )}
      </div>

       {/* AI Modal */}
       {showAIModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col">
            <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-xl">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Sparkles className="text-[#D1AA4E]" size={20}/> 
                {aiTitle}
              </h3>
              <button onClick={() => setShowAIModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              {aiLoading ? (
                <div className="flex flex-col items-center justify-center py-12">
                   <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#75876E] mb-4"></div>
                   <p className="text-gray-500 text-sm animate-pulse">Consultando a Gemini...</p>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line">
                  {aiContent}
                </div>
              )}
            </div>
            <div className="p-4 border-t bg-gray-50 rounded-b-xl flex justify-end gap-2">
              <button 
                onClick={() => {navigator.clipboard.writeText(aiContent); alert("Copiado!");}}
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 text-gray-700"
              >
                Copiar Texto
              </button>
              <button 
                onClick={() => setShowAIModal(false)}
                className="px-4 py-2 bg-[#75876E] rounded-lg text-sm font-medium hover:bg-[#5e6d58] text-white"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectList;