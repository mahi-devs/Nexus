
import React, { useState, useMemo } from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { 
  TrendingUp, Users, Calendar, 
  MessageSquare, Briefcase, ArrowUpRight, UserCheck, Send, Megaphone, Bell, Clock, Video, CheckCircle2, MoreHorizontal
} from 'lucide-react';
import { Employee, Project, Role, Message } from '../types.ts';

interface DashboardProps {
  employees: Employee[];
  projects: Project[];
  userRole: Role;
  userEmail: string;
  addNotification: (message: string, type?: string) => void;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}

const Dashboard: React.FC<DashboardProps> = ({ employees, projects, userRole, userEmail, addNotification }) => {
  const currentUser = employees.find(e => e.email.toLowerCase() === userEmail.toLowerCase()) || employees[0];
  const [notice, setNotice] = useState('');

  const stats = useMemo(() => {
    const isManager = userRole === 'MANAGER';
    const deptEmployees = isManager ? employees.filter(e => e.department === currentUser.department) : employees;
    const activeProjects = isManager ? projects.filter(p => p.assignedTo.some(id => deptEmployees.some(de => de.id === id))) : projects;
    
    return {
      staffCount: deptEmployees.length,
      activeProjects: activeProjects.length,
      retentionRate: '98.2%',
      avgPerformance: 'Exceptional'
    };
  }, [employees, projects, userRole, currentUser]);

  const handleSendNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notice.trim()) return;
    addNotification(`Notice broadcast to ${currentUser.department} department.`, 'success');
    setNotice('');
  };

  const chartData = [
    { name: 'Mon', v: 45 }, { name: 'Tue', v: 52 }, { name: 'Wed', v: 48 },
    { name: 'Thu', v: 61 }, { name: 'Fri', v: 55 }, { name: 'Sat', v: 67 },
    { name: 'Sun', v: 70 },
  ];

  const meetings = [
    { id: 1, title: 'Sprint Retrospective', time: '10:00 AM', type: 'Remote', dept: 'Engineering', participants: 8 },
    { id: 2, title: 'Project Nexus Sync', time: '02:30 PM', type: 'Boardroom B', dept: 'Engineering', participants: 4 },
    { id: 3, title: 'Client Feedback Session', time: '04:00 PM', type: 'Remote', dept: 'Design', participants: 12 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            {userRole === 'MANAGER' ? `Team Command: ${currentUser.department}` : `Welcome back, ${currentUser.name.split(' ')[0]}`}
          </h1>
          <p className="text-slate-500 mt-1">
            {userRole === 'MANAGER' ? "Oversee team operations and manage technical milestones." : "Check your schedules and manage personal tasks."}
          </p>
        </div>
        {userRole === 'MANAGER' && (
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center gap-2">
              <Bell size={16} className="text-indigo-600 animate-bounce" />
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">3 Priority Alerts</span>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label={userRole === 'MANAGER' ? "Direct Reports" : "Total Headcount"} value={stats.staffCount} icon={<Users size={20}/>} color="bg-indigo-600" />
        <StatCard label={userRole === 'MANAGER' ? "Dept Projects" : "Active Projects"} value={stats.activeProjects} icon={<Briefcase size={20}/>} color="bg-emerald-600" />
        <StatCard label="Retention Index" value={stats.retentionRate} icon={<TrendingUp size={20}/>} color="bg-amber-500" />
        <StatCard label="Performance Score" value={stats.avgPerformance} icon={<UserCheck size={20}/>} color="bg-slate-900" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <div className="flex justify-between items-center mb-10">
               <div>
                 <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Operational Pulse</h3>
                 <p className="text-xs text-slate-500 mt-1">Real-time team throughput and engagement</p>
               </div>
               <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-all"><MoreHorizontal size={20} /></button>
             </div>
             <div className="h-[350px]">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={chartData}>
                   <defs>
                     <linearGradient id="colorV" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                       <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 'bold'}} />
                   <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11}} />
                   <Tooltip contentStyle={{borderRadius: '20px', border:'none', boxShadow:'0 25px 50px -12px rgba(0,0,0,0.25)'}} />
                   <Area type="monotone" dataKey="v" stroke="#4f46e5" fill="url(#colorV)" strokeWidth={4} />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
          </div>

          {userRole === 'MANAGER' && (
            <div className="bg-indigo-600 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-3xl rounded-full translate-x-32 -translate-y-32"></div>
               <div className="relative z-10">
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
                    <Megaphone size={20} className="text-indigo-200" />
                    Internal Team Notice
                  </h3>
                  <form onSubmit={handleSendNotice} className="flex gap-4">
                     <input 
                       className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:bg-white/20 transition-all font-medium placeholder:text-white/40"
                       placeholder={`Broadcast a priority update to the ${currentUser.department} department...`}
                       value={notice}
                       onChange={e => setNotice(e.target.value)}
                     />
                     <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2">
                       <Send size={16} /> Dispatch
                     </button>
                  </form>
               </div>
            </div>
          )}
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full translate-x-16 -translate-y-16 transition-all duration-700"></div>
             <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
               <Calendar size={20} className="text-indigo-400" />
               Upcoming Milestones
             </h3>
             <div className="space-y-6">
                <AgendaItem title="Q3 Performance Evals" date="Aug 10, 2024" type="Critical" />
                <AgendaItem title="Core Upgrade Launch" date="Sept 01, 2024" type="Internal" />
                <AgendaItem title="Team Sync Meeting" date="Next Monday, 10 AM" type="Recurring" />
             </div>
          </div>
          
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <div className="flex items-center justify-between mb-8">
               <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Meeting Command Center</h3>
               <button className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 transition-all"><Calendar size={14}/></button>
             </div>
             <div className="space-y-4">
                {meetings.filter(m => userRole !== 'MANAGER' || m.dept === currentUser.department).map(m => (
                  <div key={m.id} className="p-5 bg-slate-50 border border-slate-100 rounded-[2rem] flex items-center justify-between group hover:border-indigo-200 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white text-indigo-600 rounded-2xl shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        <Video size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{m.title}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-2">
                          {m.type} • {m.participants} Present
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-black text-indigo-600 block">{m.time}</span>
                      <button className="text-[8px] font-black text-slate-300 uppercase mt-1 group-hover:text-indigo-400 transition-all">Join Link</button>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, color }: { label: string; value: string | number; icon: React.ReactNode; color: string }) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
    <div className={`${color} p-4 rounded-2xl text-white shadow-lg mb-6 w-fit transition-transform group-hover:scale-110 relative z-10`}>{icon}</div>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 relative z-10">{label}</p>
    <h3 className="text-3xl font-bold text-slate-900 relative z-10">{value}</h3>
    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-slate-50 rounded-full opacity-50 group-hover:scale-150 transition-transform"></div>
  </div>
);

const AgendaItem = ({ title, date, type }: { title: string; date: string; type: string }) => (
  <div className="flex items-center justify-between border-l-2 border-indigo-500/30 pl-4 py-1 hover:border-indigo-500 transition-all cursor-default group">
    <div>
      <p className="font-bold text-sm text-white">{title}</p>
      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{date}</p>
    </div>
    <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest bg-white/5 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{type}</span>
  </div>
);

export default Dashboard;
