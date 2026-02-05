
import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line
} from 'recharts';
import { Download, TrendingUp, Users, FileBarChart, Clock, Target, CheckCircle2 } from 'lucide-react';
import { Employee, Role, Project } from '../types.ts';

interface OperationalReportsProps {
  employees: Employee[];
  userRole: Role;
  userEmail: string;
  attendanceLogs: any[];
  projects: Project[];
}

const OperationalReports: React.FC<OperationalReportsProps> = ({ employees, userRole, userEmail, attendanceLogs, projects }) => {
  const currentUser = employees.find(e => e.email.toLowerCase() === userEmail.toLowerCase()) || employees[0];

  const filteredEmployees = useMemo(() => {
    // HR_ADMIN and SUPER_ADMIN see everyone. Managers only see their department.
    if (userRole === 'MANAGER') {
      return employees.filter(e => e.department === currentUser.department);
    }
    return employees;
  }, [employees, userRole, currentUser]);

  const teamIds = useMemo(() => filteredEmployees.map(e => e.id), [filteredEmployees]);

  const deptData = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredEmployees.forEach(emp => {
      counts[emp.department] = (counts[emp.department] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredEmployees]);

  const attendanceTrendData = useMemo(() => {
    const dateGroups: Record<string, { date: string, count: number }> = {};
    
    attendanceLogs.filter(log => teamIds.includes(log.employeeId)).forEach(log => {
      if (!dateGroups[log.date]) {
        dateGroups[log.date] = { date: log.date, count: 0 };
      }
      dateGroups[log.date].count++;
    });

    return (Object.values(dateGroups) as { date: string; count: number }[]).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).slice(-7);
  }, [attendanceLogs, teamIds]);

  const performanceKPIs = useMemo(() => {
    const allTasks = (projects || []).flatMap(p => p.tasks);
    const teamTasks = allTasks.filter(t => teamIds.includes(t.assignedTo));
    const completedTasks = teamTasks.filter(t => t.completed).length;
    
    const taskCompletionRate = teamTasks.length > 0 
      ? Math.round((completedTasks / teamTasks.length) * 100) 
      : 0;

    const uniqueDates = Array.from(new Set(attendanceLogs.map(l => l.date))).sort((a, b) => new Date(b as string).getTime() - new Date(a as string).getTime()).slice(0, 5);
    let logsCount = 0;
    uniqueDates.forEach(date => {
        logsCount += attendanceLogs.filter(l => l.date === date && teamIds.includes(l.employeeId)).length;
    });
    const attendanceRate = (uniqueDates.length * teamIds.length) > 0
        ? Math.round((logsCount / (uniqueDates.length * teamIds.length)) * 100)
        : 100;

    return {
        taskCompletionRate: `${taskCompletionRate}%`,
        attendanceRate: `${attendanceRate}%`,
        efficiencyScore: taskCompletionRate > 80 ? 'Exceptional' : 'Standard'
    };
  }, [projects, teamIds, attendanceLogs]);

  const isHR = userRole === 'HR_ADMIN' || userRole === 'SUPER_ADMIN';

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 max-w-full overflow-x-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight truncate">
              {isHR ? 'HR Intelligence Dashboard' : 'Team Performance Intel'}
            </h1>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100 shrink-0">
              <FileBarChart size={12} strokeWidth={3} />
              <span className="text-[10px] font-black uppercase tracking-widest">
                {isHR ? 'HR Analytics Engine' : 'Manager Operations'}
              </span>
            </div>
          </div>
          <p className="text-slate-500 truncate">
            {isHR ? 'Strategic workforce distribution and global performance benchmarks.' : `Performance health for the ${currentUser.department} team.`}
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20">
            <Download size={16} /> Generate Report PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <ReportCard icon={<CheckCircle2 />} title="Workforce Completion" value={performanceKPIs.taskCompletionRate} sub="Goal alignment" color="bg-emerald-50 text-emerald-600" />
         <ReportCard icon={<Clock />} title="Presence Index" value={performanceKPIs.attendanceRate} sub="Avg weekly uptime" color="bg-indigo-50 text-indigo-600" />
         <ReportCard icon={<Target />} title="Operational Score" value={performanceKPIs.efficiencyScore} sub="System benchmark" color="bg-amber-50 text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-shadow min-w-0">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-3 truncate">
               <Users size={18} className="text-indigo-600 shrink-0" />
               Staff Distribution by Dept
             </h3>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="value" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-shadow min-w-0">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-3 truncate">
               <TrendingUp size={18} className="text-emerald-600 shrink-0" />
               Workforce Activity Trends
             </h3>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const ReportCard = ({ icon, title, value, sub, color }: { icon: any, title: string, value: string, sub: string, color: string }) => (
  <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm group hover:shadow-md transition-all min-w-0 overflow-hidden">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 shrink-0 ${color}`}>
      {React.cloneElement(icon as React.ReactElement<any>, { size: 20 })}
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 truncate">{title}</p>
    <h3 className="text-2xl font-bold text-slate-900 tracking-tight truncate">{value}</h3>
    <p className="text-[10px] text-slate-500 font-bold uppercase mt-3 opacity-60 flex items-center gap-2 truncate">
      <div className="w-1 h-1 bg-slate-300 rounded-full shrink-0"></div>
      {sub}
    </p>
  </div>
);

export default OperationalReports;
