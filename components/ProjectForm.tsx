import React, { useState } from 'react';
import { NewProject, Project, ProjectStatus } from '../types';
import { Save, X, Wand2 } from 'lucide-react';

interface ProjectFormProps {
  initialData?: Project;
  onSubmit: (project: NewProject) => void;
  onCancel: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<NewProject>({
    eventName: initialData?.eventName || '',
    clientName: initialData?.clientName || '',
    clientEmail: initialData?.clientEmail || '',
    clientPhone: initialData?.clientPhone || '',
    city: initialData?.city || '',
    standSize: initialData?.standSize || 12,
    standType: initialData?.standType || 'Modular',
    budget: initialData?.budget || 0,
    startDate: initialData?.startDate || '',
    endDate: initialData?.endDate || '',
    assemblyDate: initialData?.assemblyDate || '',
    status: initialData?.status || ProjectStatus.LEAD,
    notes: initialData?.notes || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'standSize' || name === 'budget' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <h2 className="text-xl font-bold text-[#020202]">
          {initialData ? 'Editar Proyecto' : 'Nuevo Proyecto'}
        </h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          
          {/* Section: Información del Evento */}
          <div className="md:col-span-2">
             <h3 className="text-sm font-semibold text-[#75876E] uppercase tracking-wider mb-4 border-b pb-2">Datos del Evento</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Feria / Evento</label>
            <input
              required
              type="text"
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
              placeholder="Ej. FITUR 2025"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
            <input
              required
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
              placeholder="Ej. Madrid"
            />
          </div>
          
           {/* Section: Fechas */}
           <div className="md:col-span-2 mt-2">
             <h3 className="text-sm font-semibold text-[#75876E] uppercase tracking-wider mb-4 border-b pb-2">Fechas Clave</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Inicio Montaje</label>
            <input
              required
              type="date"
              name="assemblyDate"
              value={formData.assemblyDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
            />
          </div>
           <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Inicio Evento</label>
                <input
                required
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fin Evento</label>
                <input
                required
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
                />
            </div>
          </div>

          {/* Section: Cliente */}
          <div className="md:col-span-2 mt-2">
             <h3 className="text-sm font-semibold text-[#75876E] uppercase tracking-wider mb-4 border-b pb-2">Información del Cliente</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Empresa / Cliente</label>
            <input
              required
              type="text"
              name="clientName"
              value={formData.clientName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
              placeholder="Ej. Tech Solutions SL"
            />
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Contacto</label>
            <input
              required
              type="email"
              name="clientEmail"
              value={formData.clientEmail}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
              placeholder="contacto@empresa.com"
            />
          </div>

          {/* Section: Detalles Stand */}
          <div className="md:col-span-2 mt-2">
             <h3 className="text-sm font-semibold text-[#75876E] uppercase tracking-wider mb-4 border-b pb-2">Detalles del Stand</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Stand</label>
            <select
              name="standType"
              value={formData.standType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all bg-white"
            >
              <option value="Carpintería">Carpintería (Diseño Libre)</option>
              <option value="Modular">Sistema Modular</option>
              <option value="Mixto">Mixto</option>
              <option value="Diseño Personalizado">Diseño Personalizado</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tamaño (m²)</label>
                <input
                required
                type="number"
                min="0"
                name="standSize"
                value={formData.standSize}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Presupuesto (€)</label>
                <input
                required
                type="number"
                min="0"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
                />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Estado Actual</label>
             <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all bg-white"
            >
              {Object.values(ProjectStatus).map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center justify-between">
              <span>Notas Adicionales</span>
              <span className="text-xs text-[#D1AA4E] flex items-center gap-1 cursor-not-allowed opacity-50"><Wand2 size={12}/> AI Assist</span>
            </label>
            <textarea
              rows={4}
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all resize-none"
              placeholder="Detalles específicos del montaje, requerimientos de electricidad, etc."
            />
          </div>

        </div>

        <div className="mt-8 flex justify-end gap-4 pt-6 border-t border-gray-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-2 rounded-lg bg-[#75876E] text-white font-medium hover:bg-[#5e6d58] transition-all shadow-lg shadow-gray-200 flex items-center"
          >
            <Save size={18} className="mr-2" />
            Guardar Proyecto
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;