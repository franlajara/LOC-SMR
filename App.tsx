import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import Login from './components/Login';
import { Project, NewProject, ProjectStatus, User, NewUser } from './types';

// Mock initial data
const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    eventName: 'Mobile World Congress 2024',
    clientName: 'TechNova Systems',
    clientEmail: 'contact@technova.com',
    city: 'Barcelona',
    standSize: 45,
    standType: 'Diseño Personalizado',
    budget: 15000,
    startDate: '2024-02-26',
    endDate: '2024-02-29',
    assemblyDate: '2024-02-23',
    status: ProjectStatus.DESIGN,
    notes: 'Requiere pantalla LED gigante y zona de catering.',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    eventName: 'FITUR 2024',
    clientName: 'Viajes Globales',
    clientEmail: 'marketing@vglobales.com',
    city: 'Madrid',
    standSize: 24,
    standType: 'Modular',
    budget: 4500,
    startDate: '2024-01-24',
    endDate: '2024-01-28',
    assemblyDate: '2024-01-22',
    status: ProjectStatus.DELIVERED,
    notes: 'Entrega de llaves el día 22 a las 18:00.',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    eventName: 'Alimentaria 2024',
    clientName: 'Sabores del Sur',
    clientEmail: 'info@saboressur.es',
    city: 'Barcelona',
    standSize: 120,
    standType: 'Carpintería',
    budget: 35000,
    startDate: '2024-03-18',
    endDate: '2024-03-21',
    assemblyDate: '2024-03-14',
    status: ProjectStatus.QUOTATION,
    notes: 'Pendiente confirmar colores corporativos.',
    createdAt: new Date().toISOString()
  }
];

const MOCK_USERS: User[] = [
    {
        id: '1',
        name: 'Administrador Principal',
        email: 'admin@loc.com',
        role: 'Admin',
        password: 'password123', // Just a placeholder, main check is in App.tsx
        createdAt: new Date().toISOString()
    },
    {
        id: '2',
        name: 'Gestor de Proyectos',
        email: 'gestor@loc.com',
        role: 'Gestor',
        password: 'password123',
        createdAt: new Date().toISOString()
    }
];

const App: React.FC = () => {
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loginError, setLoginError] = useState<string>('');

  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Projects State
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);

  // Users State
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [editingUser, setEditingUser] = useState<User | undefined>(undefined);

  // Persistence
  useEffect(() => {
    // Load Data
    const savedProjects = localStorage.getItem('standflow_projects');
    if (savedProjects) setProjects(JSON.parse(savedProjects));
    
    const savedUsers = localStorage.getItem('standflow_users');
    if (savedUsers) setUsers(JSON.parse(savedUsers));

    // Check session
    const sessionUser = sessionStorage.getItem('loc_session');
    if (sessionUser) setCurrentUser(JSON.parse(sessionUser));
  }, []);

  useEffect(() => {
    localStorage.setItem('standflow_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('standflow_users', JSON.stringify(users));
  }, [users]);

  // Auth Handlers
  const handleLogin = (email: string, pass: string) => {
    setLoginError('');
    
    // 1. Check Master Admin Credentials
    if ((email === 'admin' || email === 'admin@loc.com') && pass === 'Netwark2178') {
      const adminUser: User = { 
        id: '0', 
        name: 'Super Admin', 
        email: 'admin@loc.com', 
        role: 'Admin', 
        createdAt: new Date().toISOString() 
      };
      setCurrentUser(adminUser);
      sessionStorage.setItem('loc_session', JSON.stringify(adminUser));
      return;
    }

    // 2. Check User List
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);
    if (foundUser) {
      setCurrentUser(foundUser);
      sessionStorage.setItem('loc_session', JSON.stringify(foundUser));
    } else {
      setLoginError('Credenciales incorrectas. Verifica tu usuario y contraseña.');
    }
  };

  const handleGoogleLogin = (email: string) => {
    setLoginError('');

    // 1. Check if email is the master admin email
    if (email === 'admin@loc.com') {
       const adminUser: User = { 
        id: '0', 
        name: 'Super Admin', 
        email: 'admin@loc.com', 
        role: 'Admin', 
        createdAt: new Date().toISOString() 
      };
      setCurrentUser(adminUser);
      sessionStorage.setItem('loc_session', JSON.stringify(adminUser));
      return;
    }

    // 2. Check if the google email exists in our user list
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (foundUser) {
      setCurrentUser(foundUser);
      sessionStorage.setItem('loc_session', JSON.stringify(foundUser));
    } else {
      setLoginError(`El usuario de Google (${email}) no está registrado en el sistema. Contacta con el administrador.`);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('loc_session');
    setLoginError('');
    // Clear Google session logic if needed, but session storage clear is usually enough for the app state
  };

  // Project Handlers
  const handleCreateProject = (newProject: NewProject) => {
    const project: Project = {
      ...newProject,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setProjects([project, ...projects]);
    setActiveTab('projects');
  };

  const handleUpdateProject = (updatedData: NewProject) => {
    if (!editingProject) return;
    const updatedProject = { ...editingProject, ...updatedData };
    setProjects(projects.map(p => p.id === updatedProject.id ? updatedProject : p));
    setEditingProject(undefined);
    setActiveTab('projects');
  };

  const handleStatusChange = (id: string, status: ProjectStatus) => {
    setProjects(projects.map(p => p.id === id ? { ...p, status } : p));
  };

  const startEditProject = (project: Project) => {
    setEditingProject(project);
    setActiveTab('edit-project');
  };

  // User Handlers
  const handleCreateUser = (newUser: NewUser) => {
      const user: User = {
          ...newUser,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString()
      };
      setUsers([...users, user]);
      setActiveTab('users');
  };

  const handleUpdateUser = (updatedData: NewUser) => {
      if(!editingUser) return;
      const updatedUser = { ...editingUser, ...updatedData };
      setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
      setEditingUser(undefined);
      setActiveTab('users');
  };

  const handleDeleteUser = (id: string) => {
      setUsers(users.filter(u => u.id !== id));
  };

  const startEditUser = (user: User) => {
      setEditingUser(user);
      setActiveTab('edit-user');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard projects={projects} />;
        
      case 'projects':
        return (
          <div className="space-y-6 animate-fade-in">
             <div className="flex justify-between items-center">
                <div>
                   <h1 className="text-3xl font-bold text-[#020202]">Proyectos</h1>
                   <p className="text-gray-500 mt-1">Gestiona todos tus proyectos de stands desde aquí.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('new-project')}
                  className="bg-[#75876E] hover:bg-[#5e6d58] text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-gray-200"
                >
                  + Nuevo Proyecto
                </button>
             </div>
             <ProjectList 
               projects={projects} 
               onEdit={startEditProject} 
               onStatusChange={handleStatusChange} 
             />
          </div>
        );
      case 'new-project':
        return (
           <div className="max-w-4xl mx-auto py-6">
             <ProjectForm 
                onSubmit={handleCreateProject} 
                onCancel={() => setActiveTab('projects')} 
             />
           </div>
        );
      case 'edit-project':
        return (
            <div className="max-w-4xl mx-auto py-6">
             <ProjectForm 
                initialData={editingProject} 
                onSubmit={handleUpdateProject} 
                onCancel={() => {
                  setEditingProject(undefined);
                  setActiveTab('projects');
                }} 
             />
            </div>
        );

      // User Management Routes
      case 'users':
        return (
            <div className="space-y-6 animate-fade-in">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-[#020202]">Gestión de Usuarios</h1>
                        <p className="text-gray-500 mt-1">Administra los accesos y roles del equipo.</p>
                    </div>
                    <button 
                        onClick={() => setActiveTab('new-user')}
                        className="bg-[#75876E] hover:bg-[#5e6d58] text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-gray-200"
                    >
                        + Nuevo Usuario
                    </button>
                </div>
                <UserList 
                    users={users} 
                    onEdit={startEditUser} 
                    onDelete={handleDeleteUser}
                />
            </div>
        );
      case 'new-user':
          return (
              <div className="py-6">
                  <UserForm 
                    onSubmit={handleCreateUser}
                    onCancel={() => setActiveTab('users')}
                  />
              </div>
          );
      case 'edit-user':
          return (
              <div className="py-6">
                  <UserForm 
                    initialData={editingUser}
                    onSubmit={handleUpdateUser}
                    onCancel={() => {
                        setEditingUser(undefined);
                        setActiveTab('users');
                    }}
                  />
              </div>
          );

      default:
        return <Dashboard projects={projects} />;
    }
  };

  // Auth Guard
  if (!currentUser) {
    return <Login onLogin={handleLogin} onGoogleLogin={handleGoogleLogin} error={loginError} />;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout}>
      {renderContent()}
    </Layout>
  );
};

export default App;