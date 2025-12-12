import React, { useState } from 'react';
import { NewUser, User } from '../types';
import { Save, X, Eye, EyeOff } from 'lucide-react';

interface UserFormProps {
  initialData?: User;
  onSubmit: (user: NewUser) => void;
  onCancel: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<NewUser>({
    name: initialData?.name || '',
    email: initialData?.email || '',
    password: initialData?.password || '',
    role: initialData?.role || 'Gestor',
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up max-w-2xl mx-auto">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <h2 className="text-xl font-bold text-[#020202]">
          {initialData ? 'Editar Usuario' : 'Nuevo Usuario'}
        </h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
              placeholder="Ej. Juan Pérez"
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all"
              placeholder="juan@empresa.com"
            />
        </div>

        <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <div className="relative">
                <input
                required={!initialData} // Solo requerido si es nuevo
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all pr-10"
                placeholder={initialData ? "Dejar en blanco para no cambiar" : "••••••••"}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>
             {initialData && <p className="text-xs text-gray-500 mt-1">Escribe una nueva contraseña solo si deseas cambiarla.</p>}
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#75876E] focus:border-transparent outline-none transition-all bg-white"
            >
              <option value="Admin">Admin</option>
              <option value="Gestor">Gestor</option>
            </select>
        </div>

        <div className="flex justify-end gap-4 pt-6 border-t border-gray-100 mt-6">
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
            Guardar Usuario
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
