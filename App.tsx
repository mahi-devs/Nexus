
import React, { useState, useRef, useEffect } from 'react';
import { MemoryRouter, Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router';
import { 
  Users, LayoutDashboard, Clock, CreditCard, Briefcase, 
  ShieldCheck, Menu, X, LogOut, Bell, Check, CheckSquare,
  BarChart3, FileText, Search, UserCheck, Settings as SettingsIcon,
  ShieldAlert, Database, Terminal, Cpu, Server, Activity, User, Shield, 
  Globe, HardDrive, Lock, Zap
} from 'lucide-react';
import { INITIAL_EMPLOYEES, INITIAL_PROJECTS } from './constants.tsx';
import { Role, Employee, Project, Message } from './types.ts';

// Pages
import Dashboard from './pages/Dashboard.tsx';
import EmployeeDirectory from './pages/EmployeeDirectory.tsx';
import Attendance from './pages/Attendance.tsx';
import Payroll from './pages/Payroll.tsx';
import Projects from './pages/Projects.tsx';
import Tasks from './pages/Tasks.tsx';
import Login from './pages/Login.tsx';
import OperationalReports from './pages/OperationalReports.tsx';
import SystemConfig from './pages/SystemConfig.tsx';
import SecurityGovernance from './pages/SecurityGovernance.tsx';
import Security from './pages/Security.tsx';

const AppContent: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [messages, setMessages] = useState<Message[]>([]);
  
  const [attendanceLogs, setAttendanceLogs] = useState<any[]>([
    { name: 'Michael Ross', employeeId: '2', date: 'Jul 15, 2024', status: 'Present', checkIn: '09:00 AM', checkOut: '06:00 PM', type: 'System' },
    { name: 'Grace Hopper', employeeId: 'hr1', date: 'Jul 15, 2024', status: 'Present', checkIn: '09:00 AM', checkOut: '06:00 PM', type: 'System' },
  ]);
  
  const [leaveRequests, setLeaveRequests] = useState<any[]>([
    { id: 1, name: 'Michael Ross', employeeId: '2', type: 'Sick Leave', reason: 'Fever.', date: 'Jul 20 - Jul 21', status: 'pending' },
  ]);
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<Role>('EMPLOYEE');
  const [userEmail, setUserEmail] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState<any[]>([]);

  const navigate = useNavigate();

  const addNotification = (message: string, type = 'info') => {
    const id = Date.now();
    const newNotif = { id, message, type };
    setNotifications(prev => [...prev, newNotif]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const handleLogin = (email: string, role: Role) => {
    setUserEmail(email);
    setUserRole(role);
    setIsAuthenticated(true);
    navigate('/');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    navigate('/');
  };

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="*" element={<Login onLogin={handleLogin} />} />
      </Routes>
    );
  }

  const currentUser = employees.find(e => e.email.toLowerCase() === userEmail.toLowerCase()) || employees[0];

  return (
    <div className="min-h-screen flex bg-slate-50 relative selection:bg-indigo-100">
      {/* Toast Notifications */}
      <div className="fixed top-6 right-6 z-[300] space-y-3 pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className="pointer-events-auto animate-in slide-in-from-right duration-300">
            <div className={`px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 border ${
              n.type === 'success' ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-900 text-white border-slate-700'
            }`}>
              <p className="font-semibold text-sm">{n.message}</p>
              <button onClick={() => setNotifications(prev => prev.filter(x => x.id !== n.id))} className="ml-4 opacity-50 hover:opacity-100">
                <X size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <aside className={`${isSidebarOpen ? 'w-72' : 'w-24'} bg-slate-900 transition-all duration-300 flex flex-col fixed h-full z-50`}>
        <div className="p-8 flex items-center">
          {isSidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <h1 className="text-white font-black text-2xl tracking-tight">Nexus</h1>
            </div>
          ) : (
            <div className="w-full flex justify-center">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <ShieldCheck className="text-white" size={20} />
              </div>
            </div>
          )}
        </div>

        <nav className="flex-1 mt-6 px-5 space-y-1 overflow-y-auto hide-scrollbar pb-10">
          <div className={`pt-2 pb-2 px-5 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ${!isSidebarOpen && 'hidden'}`}>Core</div>
          <SidebarItem to="/" icon={<LayoutDashboard size={22} />} label="Dashboard" collapsed={!isSidebarOpen} />
          <SidebarItem to="/tasks" icon={<CheckSquare size={22} />} label="Task List" collapsed={!isSidebarOpen} />

          <div className="space-y-1">
            <div className={`pt-6 pb-2 px-5 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ${!isSidebarOpen && 'hidden'}`}>Personal Hub</div>
            <SidebarItem to="/attendance" icon={<Clock size={22} />} label="My Attendance" collapsed={!isSidebarOpen} />
            {/* Compensation removed for Managers, HR Admins, and Super Admins */}
            {userRole !== 'SUPER_ADMIN' && userRole !== 'MANAGER' && userRole !== 'HR_ADMIN' && (
              <SidebarItem to="/payroll" icon={<CreditCard size={22} />} label="Compensation" collapsed={!isSidebarOpen} />
            )}
          </div>

          {(userRole === 'HR_ADMIN' || userRole === 'SUPER_ADMIN' || userRole === 'MANAGER') && (
            <div className="space-y-1">
              <div className={`pt-6 pb-2 px-5 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ${!isSidebarOpen && 'hidden'}`}>
                Administration
              </div>
              <SidebarItem to="/employees" icon={<Users size={22} />} label="Staff Directory" collapsed={!isSidebarOpen} />
              <SidebarItem to="/attendance" icon={<Clock size={22} />} label="Attendance Registry" collapsed={!isSidebarOpen} />
              <SidebarItem to="/payroll" icon={<CreditCard size={22} />} label="Payroll Preparation" collapsed={!isSidebarOpen} />
            </div>
          )}

          {userRole === 'SUPER_ADMIN' && (
            <div className="space-y-1">
              <div className={`pt-6 pb-2 px-5 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ${!isSidebarOpen && 'hidden'}`}>Governance</div>
              <SidebarItem to="/system-config" icon={<Globe size={22} />} label="System Config" collapsed={!isSidebarOpen} />
              <SidebarItem to="/security-governance" icon={<Shield size={22} />} label="Security & Backup" collapsed={!isSidebarOpen} />
            </div>
          )}

          {(userRole === 'MANAGER' || userRole === 'SYSTEM_ADMIN') && (
            <div className="space-y-1">
              <div className={`pt-6 pb-2 px-5 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ${!isSidebarOpen && 'hidden'}`}>Operational Hub</div>
              {userRole === 'MANAGER' && <SidebarItem to="/projects" icon={<Briefcase size={22} />} label="Projects" collapsed={!isSidebarOpen} />}
              {userRole === 'SYSTEM_ADMIN' && <SidebarItem to="/security" icon={<Terminal size={22} />} label="Terminal Console" collapsed={!isSidebarOpen} />}
            </div>
          )}
        </nav>

        <div className="p-6 border-t border-slate-800">
          <button onClick={handleLogout} className="flex items-center gap-4 w-full px-5 py-4 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-2xl transition-all group">
            <LogOut size={20} className="group-hover:rotate-180 transition-transform duration-500" />
            {isSidebarOpen && <span className="font-bold text-sm">Sign Out</span>}
          </button>
        </div>
      </aside>

      <main className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-72' : 'ml-24'} min-w-0`}>
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors">
              <Menu size={20} />
            </button>
            <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest">
              {userRole.replace('_', ' ')} <span className="text-indigo-600">Terminal</span>
            </h2>
          </div>
          
          <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 pl-6 border-l border-slate-200">
                  <div className="text-right hidden md:block">
                    <p className="text-sm font-black text-slate-900">{currentUser.name}</p>
                    <p className="text-[10px] text-indigo-600 font-black uppercase tracking-widest">{currentUser.position}</p>
                  </div>
                  <div className="relative group cursor-pointer">
                    <img src={currentUser.avatar} className="w-10 h-10 rounded-2xl border-2 border-white shadow-md group-hover:scale-105 transition-transform" alt="Profile" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                  </div>
              </div>
          </div>
        </header>

        <div className="p-10 w-full overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard employees={employees} projects={projects} userRole={userRole} userEmail={userEmail} addNotification={addNotification} messages={messages} setMessages={setMessages} />} />
            <Route path="/tasks" element={<Tasks employees={employees} projects={projects} setProjects={setProjects} userRole={userRole} userEmail={userEmail} addNotification={addNotification} />} />
            <Route path="/employees" element={<EmployeeDirectory employees={employees} setEmployees={setEmployees} userRole={userRole} userEmail={userEmail} addNotification={addNotification} setMessages={setMessages} />} />
            <Route path="/attendance" element={<Attendance employees={employees} userRole={userRole} userEmail={userEmail} attendanceLogs={attendanceLogs} setAttendanceLogs={setAttendanceLogs} leaveRequests={leaveRequests} setLeaveRequests={setLeaveRequests} addNotification={addNotification} />} />
            <Route path="/payroll" element={<Payroll employees={employees} userRole={userRole} userEmail={userEmail} addNotification={addNotification} />} />
            <Route path="/projects" element={<Projects employees={employees} projects={projects} setProjects={setProjects} userRole={userRole} userEmail={userEmail} addNotification={addNotification} />} />
            <Route path="/system-config" element={<SystemConfig userRole={userRole} addNotification={addNotification} />} />
            <Route path="/security-governance" element={<SecurityGovernance userRole={userRole} addNotification={addNotification} />} />
            <Route path="/security" element={<Security userRole={userRole} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

const SidebarItem = ({ to, icon, label, collapsed }: { to: string; icon: React.ReactNode; label: string; collapsed: boolean }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all relative group ${isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
      <span className={`shrink-0 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>{icon}</span>
      {!collapsed && <span className="font-bold text-sm truncate tracking-tight">{label}</span>}
      {isActive && !collapsed && <div className="absolute right-4 w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>}
    </Link>
  );
};

const App: React.FC = () => {
  return (
    <MemoryRouter>
      <AppContent />
    </MemoryRouter>
  );
};

export default App;
