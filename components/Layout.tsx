import React, { ReactNode } from 'react';
import { LayoutDashboard, FolderKanban, PlusCircle, Settings, Menu, X, Users, LogOut } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  // Brand Palette:
  // Primary (Interaction/Moss): #75876E
  // Background Accent (Sage): #DBDFC9
  // Active Text: White
  // Hover BG: #DBDFC9 with opacity

  const NavItem = ({ id, icon: Icon, label }: { id: string; icon: any; label: string }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center w-full px-4 py-3 mb-2 rounded-lg transition-colors ${
        activeTab === id || (activeTab.startsWith('new-') && id === activeTab.replace('new-', '') + 's') || (activeTab.startsWith('edit-') && id === activeTab.replace('edit-', '') + 's') 
          ? 'bg-[#75876E] text-white shadow-md shadow-stone-200'
          : 'text-gray-600 hover:bg-[#DBDFC9]/50'
      }`}
    >
      <Icon size={20} className="mr-3" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-[#f8f9fa] overflow-hidden">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 shadow-sm z-10">
        <div className="flex flex-col items-center px-4 py-8 border-b border-gray-100 text-center">
          <div className="w-20 h-20 rounded-full mb-3 shadow-sm border border-[#DBDFC9] overflow-hidden bg-[#DBDFC9]/30">
             <img 
               src="/logo.png" 
               alt="LOC Logo" 
               className="w-full h-full object-cover"
               onError={(e) => {
                 e.currentTarget.style.display = 'none';
               }}
             />
          </div>
          <h1 className="text-xl font-bold text-[#020202] tracking-tight font-[Inter] leading-none">LOC</h1>
          <span className="text-[10px] font-medium text-[#75876E] tracking-[0.2em] uppercase mt-1">Smart Room BCN</span>
        </div>
        
        <nav className="flex-1 px-4 py-6">
          <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem id="projects" icon={FolderKanban} label="Proyectos" />
          <NavItem id="users" icon={Users} label="Usuarios" />
          <NavItem id="new-project" icon={PlusCircle} label="Nuevo Proyecto" />
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={onLogout}
            className="flex items-center w-full px-4 py-3 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors mb-2"
          >
            <LogOut size={18} className="mr-3" />
            <span className="font-medium">Cerrar Sesión</span>
          </button>
          
          <div className="flex items-center px-4 py-2 text-sm text-gray-400">
            <Settings size={16} className="mr-3" />
            v1.0.0
          </div>
        </div>
      </aside>

      {/* Mobile Header & Menu */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="md:hidden flex items-center justify-between bg-white px-4 py-3 border-b border-gray-200 z-20">
          <div className="flex items-center">
             <div className="w-8 h-8 rounded-full overflow-hidden mr-2 border border-[#DBDFC9]">
                <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
             </div>
             <div>
               <span className="text-lg font-bold text-[#020202] block leading-none">LOC</span>
               <span className="text-[10px] text-[#75876E] uppercase tracking-wider block">Smart Room BCN</span>
             </div>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </header>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-14 left-0 w-full bg-white border-b border-gray-200 z-30 shadow-xl">
             <nav className="p-4">
               <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
               <NavItem id="projects" icon={FolderKanban} label="Proyectos" />
               <NavItem id="users" icon={Users} label="Usuarios" />
               <NavItem id="new-project" icon={PlusCircle} label="Nuevo Proyecto" />
               <hr className="my-2 border-gray-100"/>
               <button 
                onClick={onLogout}
                className="flex items-center w-full px-4 py-3 text-red-500 font-medium"
               >
                 <LogOut size={20} className="mr-3" />
                 Cerrar Sesión
               </button>
             </nav>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4 md:p-8 relative">
           <div className="max-w-7xl mx-auto h-full">
            {children}
           </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;