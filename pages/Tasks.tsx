
import React, { useState, useMemo } from 'react';
import { Plus, Clock, CheckCircle2, Circle, Calendar, Layout, Trash2, X, ChevronRight, Target, AlertTriangle, User, ChevronDown, BarChart3, Users } from 'lucide-react';
import { Employee, Project, Task, TaskStatus, Role } from '../types.ts';

interface TasksProps {
  employees: Employee[];
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  userRole: Role;
  userEmail: string;
  addNotification: (message: string, type?: string) => void;
}

const Tasks: React.FC<TasksProps> = ({ employees, projects, setProjects, userRole, userEmail, addNotification }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'completed'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  
  const currentUser = employees.find(e => e.email.toLowerCase() === userEmail.toLowerCase()) || employees[0];

  const [newTask, setNewTask] = useState<{ title: string; dueDate: string; projectId: string; status: TaskStatus; assignedTo: string }>({ 
    title: '', 
    dueDate: '', 
    projectId: projects[0]?.id || '',
    status: 'Not Started',
    assignedTo: currentUser.id
  });

  const myTasks = useMemo(() => {
    const tasks: (Task & { projectName: string; projectId: string })[] = [];
    projects.forEach(p => {
      p.tasks.forEach(t => {
        const isMine = t.assignedTo === currentUser.id;
        const isTeamTask = userRole === 'MANAGER' && employees.find(e => e.id === t.assignedTo)?.department === currentUser.department;
        const isAdminScope = userRole === 'SUPER_ADMIN' || userRole === 'HR_ADMIN' || userRole === 'SYSTEM_ADMIN';

        if (isMine || isTeamTask || isAdminScope) {
          tasks.push({ ...t, projectName: p.name, projectId: p.id });
        }
      });
    });
    return tasks.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  }, [projects, currentUser, userRole, employees]);

  const progressStats = useMemo(() => {
    if (userRole !== 'MANAGER') return null;
    const total = myTasks.length;
    const completed = myTasks.filter(t => t.completed).length;
    const blocked = myTasks.filter(t => t.status === 'Blocked').length;
    return {
      percent: total > 0 ? Math.round((completed / total) * 100) : 0,
      total,
      completed,
      blocked
    };
  }, [myTasks, userRole]);

  const filteredTasks = useMemo(() => {
    if (activeTab === 'pending') return myTasks.filter(t => !t.completed);
    if (activeTab === 'completed') return myTasks.filter(t => t.completed);
    return myTasks;
  }, [myTasks, activeTab]);

  const handleToggleTask = (projectId: string, taskId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return {
          ...p,
          tasks: p.tasks.map(t => {
            if (t.id === taskId) {
              const isNowCompleted = !t.completed;
              return { 
                ...t, 
                completed: isNowCompleted,
                status: isNowCompleted ? 'Completed' : 'In Progress'
              };
            }
            return t;
          })
        };
      }
      return p;
    }));
    addNotification('Status updated.', 'success');
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.dueDate || !newTask.projectId) return;

    const task: Task = {
      id: `t${Date.now()}`,
      title: newTask.title,
      dueDate: newTask.dueDate,
      completed: newTask.status === 'Completed',
      assignedTo: newTask.assignedTo,
      status: newTask.status
    };

    setProjects(prev => prev.map(p => {
      if (p.id === newTask.projectId) {
        return { ...p, tasks: [...p.tasks, task] };
      }
      return p;
    }));

    setShowAddModal(false);
    setNewTask({ title: '', dueDate: '', projectId: projects[0]?.id || '', status: 'Not Started', assignedTo: currentUser.id });
    addNotification('Task assigned successfully.', 'success');
  };

  const handleDeleteTask = (projectId: string, taskId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return {
          ...p,
          tasks: p.tasks.filter(t => t.id !== taskId)
        };
      }
      return p;
    }));
    addNotification('Entry removed.', 'info');
  };

  const getStatusBadgeStyles = (status: TaskStatus) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Blocked': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'In Progress': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case 'Not Started': return 'bg-slate-50 text-slate-500 border-slate-100';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  const teamMembers = useMemo(() => {
    if (userRole === 'MANAGER') {
      return employees.filter(e => e.department === currentUser.department);
    }
    return [currentUser];
  }, [employees, userRole, currentUser]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-full overflow-x-hidden pb-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold text-slate-900 truncate">
            {userRole === 'MANAGER' ? `Team Deliverables (${currentUser.department})` : 'My Daily Tasks'}
          </h1>
          <p className="text-slate-500 mt-1 break-words">Manage and update organizational milestones.</p>
        </div>
        {userRole === 'MANAGER' && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 shrink-0 transition-all hover:-translate-y-1"
          >
            <Plus size={18} strokeWidth={3} /> Assign Objective
          </button>
        )}
      </div>

      {userRole === 'MANAGER' && progressStats && (
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
           <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>Team Throughput</span>
                <span className="text-indigo-600">{progressStats.percent}% Complete</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${progressStats.percent}%` }}></div>
              </div>
           </div>
           <div className="flex items-center gap-8">
              <div>
                <p className="text-3xl font-black text-slate-900">{progressStats.total}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Objectives</p>
              </div>
              <div className="h-10 w-px bg-slate-100"></div>
              <div>
                <p className="text-3xl font-black text-rose-500">{progressStats.blocked}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Blocked Items</p>
              </div>
           </div>
           <div className="flex justify-end">
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center gap-4">
                <BarChart3 className="text-indigo-600" size={20} />
                <div>
                   <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Health Index</p>
                   <p className="text-xs font-bold text-slate-700">Stable Velocity</p>
                </div>
              </div>
           </div>
        </div>
      )}

      <div className="flex gap-4 p-1.5 bg-slate-100 rounded-2xl w-fit overflow-x-auto hide-scrollbar shrink-0 border border-slate-200">
        {(['all', 'pending', 'completed'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab === 'pending' ? 'Active Queue' : tab === 'all' ? 'Master List' : 'Success Archive'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] p-20 border border-slate-200 text-center space-y-4">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-slate-200">
              <CheckCircle2 size={40} />
            </div>
            <p className="text-slate-400 font-bold italic">No records in current view.</p>
          </div>
        ) : (
          filteredTasks.map(task => {
            const assignee = employees.find(e => e.id === task.assignedTo);
            return (
              <div 
                key={task.id} 
                className={`bg-white p-6 sm:p-8 rounded-[2rem] border transition-all flex flex-col sm:flex-row sm:items-center justify-between group gap-6 min-w-0 overflow-hidden ${
                  task.completed ? 'border-emerald-100 bg-emerald-50/10' : 'border-slate-100 hover:border-indigo-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-center gap-6 min-w-0 flex-1">
                  <button 
                    onClick={() => handleToggleTask(task.projectId, task.id)}
                    className={`transition-all shrink-0 ${task.completed ? 'text-emerald-500' : 'text-slate-200 hover:text-indigo-400'}`}
                  >
                    {task.completed ? <CheckCircle2 size={32} /> : <Circle size={32} />}
                  </button>
                  <div className="space-y-2 min-w-0 flex-1">
                    <div className="flex items-center gap-4 flex-wrap">
                      <h3 className={`font-bold text-lg transition-all truncate max-w-[200px] sm:max-w-[500px] ${task.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                        {task.title}
                      </h3>
                      <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black border uppercase tracking-widest shrink-0 ${getStatusBadgeStyles(task.status)}`}>
                        {task.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest flex-wrap">
                      <span className="text-indigo-600 flex items-center gap-1.5 bg-indigo-50 px-3 py-1 rounded-lg truncate max-w-[200px]">
                        <Layout size={12} /> {task.projectName}
                      </span>
                      {assignee && (
                        <span className="text-slate-500 flex items-center gap-1.5 truncate bg-slate-100 px-3 py-1 rounded-lg">
                          <Users size={12} /> {assignee.name}
                        </span>
                      )}
                      <span className={`flex items-center gap-1.5 shrink-0 ${new Date(task.dueDate) < new Date() && !task.completed ? 'text-rose-500' : 'text-slate-400'}`}>
                        <Calendar size={12} /> {task.dueDate}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity justify-end shrink-0">
                  {userRole === 'MANAGER' && (
                    <button 
                      onClick={() => handleDeleteTask(task.projectId, task.id)}
                      className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                      title="Purge Task"
                    >
                      <Trash2 size={20} />
                    </button>
                  )}
                  <ChevronRight size={24} className="text-slate-100 hidden sm:block" />
                </div>
              </div>
            );
          })
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[500] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-slate-900 p-10 text-white flex justify-between items-center">
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-4 bg-indigo-600 rounded-2xl shrink-0 shadow-lg">
                  <Target size={24} />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">Assign Objective</h2>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white transition-colors shrink-0">
                <X size={32} />
              </button>
            </div>
            <form onSubmit={handleAddTask} className="p-10 space-y-8 overflow-y-auto max-h-[70vh] hide-scrollbar">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Task Descriptor</label>
                <input 
                  required 
                  className="w-full p-5 border border-slate-200 rounded-2xl bg-slate-50 font-bold text-sm outline-none focus:border-indigo-400 transition-all placeholder:text-slate-300" 
                  value={newTask.title} 
                  onChange={e => setNewTask({...newTask, title: e.target.value})} 
                  placeholder="e.g. Conduct system throughput analysis"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Stream</label>
                  <div className="relative">
                    <select 
                      className="w-full p-5 pr-10 border border-slate-200 rounded-2xl bg-slate-50 font-bold text-sm outline-none cursor-pointer focus:border-indigo-400 appearance-none"
                      value={newTask.projectId}
                      onChange={e => setNewTask({...newTask, projectId: e.target.value})}
                    >
                      {projects.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assigned Personnel</label>
                  <div className="relative">
                    <select 
                      className="w-full p-5 pr-10 border border-slate-200 rounded-2xl bg-slate-50 font-bold text-sm outline-none cursor-pointer focus:border-indigo-400 appearance-none"
                      value={newTask.assignedTo}
                      onChange={e => setNewTask({...newTask, assignedTo: e.target.value})}
                    >
                      {teamMembers.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Delivery Deadline</label>
                  <input 
                    type="date" 
                    required 
                    className="w-full p-5 border border-slate-200 rounded-2xl bg-slate-50 font-bold text-sm outline-none focus:border-indigo-400 transition-all" 
                    value={newTask.dueDate} 
                    onChange={e => setNewTask({...newTask, dueDate: e.target.value})} 
                  />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Priority Phase</label>
                   <div className="relative">
                    <select 
                      className="w-full p-5 pr-10 border border-slate-200 rounded-2xl bg-slate-50 font-bold text-sm outline-none cursor-pointer focus:border-indigo-400 appearance-none"
                      value={newTask.status}
                      onChange={e => setNewTask({...newTask, status: e.target.value as TaskStatus})}
                    >
                      <option value="Not Started">Planning Phase</option>
                      <option value="In Progress">Active Execution</option>
                      <option value="Blocked">Stalled / Blocked</option>
                      <option value="Completed">Finalized</option>
                    </select>
                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full py-6 bg-indigo-600 text-white font-black rounded-3xl shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-4 hover:-translate-y-1"
              >
                <Plus size={20} strokeWidth={3} /> Commit Task
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
