import React from 'react';
import { Project, ProjectStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, Briefcase, Clock, CheckCircle } from 'lucide-react';

interface DashboardProps {
  projects: Project[];
}

// Brand Palette Mapping
// #75876E (Moss/Green)
// #D1AA4E (Gold)
// #E6C157 (Mustard)
// #DBDFC9 (Sage/Light Green)
// #BFBEBF (Light Gray)
// #7F8080 (Medium Gray)
// #020202 (Black)

const COLORS = ['#75876E', '#D1AA4E', '#E6C157', '#7F8080', '#BFBEBF', '#DBDFC9'];

const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
  
  // Calculate stats
  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status !== ProjectStatus.DELIVERED && p.status !== ProjectStatus.CANCELLED).length;
  const totalBudget = projects.reduce((acc, curr) => acc + curr.budget, 0);
  const completedProjects = projects.filter(p => p.status === ProjectStatus.DELIVERED).length;

  // Data for charts
  const statusCounts = projects.reduce((acc, project) => {
    acc[project.status] = (acc[project.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.keys(statusCounts).map((status) => ({
    name: status,
    value: statusCounts[status]
  }));

  // Revenue by month (simplified mock logic based on start date)
  const revenueByMonth = projects.reduce((acc, project) => {
    const month = new Date(project.startDate).toLocaleString('es-ES', { month: 'short' });
    const existing = acc.find(item => item.name === month);
    if (existing) {
      existing.total += project.budget;
    } else {
      acc.push({ name: month, total: project.budget });
    }
    return acc;
  }, [] as { name: string, total: number }[]);
  
  const StatCard = ({ title, value, icon: Icon, bgClass, iconClass }: { title: string, value: string, icon: any, bgClass: string, iconClass: string }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start justify-between hover:shadow-md transition-shadow">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-[#020202]">{value}</h3>
      </div>
      <div className={`p-3 rounded-lg ${bgClass}`}>
        <Icon size={24} className={iconClass} />
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#020202]">Dashboard General</h1>
        <p className="text-gray-500 mt-2">Resumen de la actividad y métricas clave.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Proyectos" 
          value={totalProjects.toString()} 
          icon={Briefcase} 
          bgClass="bg-[#75876E]/10"
          iconClass="text-[#75876E]"
        />
        <StatCard 
          title="Presupuesto Total" 
          value={`${totalBudget.toLocaleString('es-ES')} €`} 
          icon={DollarSign} 
          bgClass="bg-[#D1AA4E]/10"
          iconClass="text-[#D1AA4E]"
        />
        <StatCard 
          title="En Curso" 
          value={activeProjects.toString()} 
          icon={Clock} 
          bgClass="bg-[#E6C157]/10"
          iconClass="text-[#E6C157]" 
        />
        <StatCard 
          title="Entregados" 
          value={completedProjects.toString()} 
          icon={CheckCircle} 
          bgClass="bg-[#BFBEBF]/20"
          iconClass="text-[#7F8080]" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Status Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-[#020202] mb-6">Estado de Proyectos</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
             {pieData.map((entry, index) => (
               <div key={index} className="flex items-center text-sm">
                 <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                 <span className="text-gray-600">{entry.name} ({entry.value})</span>
               </div>
             ))}
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-[#020202] mb-6">Presupuesto Estimado por Mes</h3>
          <div className="h-80">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={revenueByMonth}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
                <Tooltip 
                  cursor={{fill: '#f3f4f6'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="total" fill="#75876E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;