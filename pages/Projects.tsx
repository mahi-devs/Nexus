
import React, { useState } from 'react';
import { Briefcase, Plus, Calendar, Target, UserCheck, Zap, Layers, X, Rocket, Users, Check, Search } from 'lucide-react';
import { Employee, Project, Role } from '../types.ts';

interface ProjectsProps {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  employees: Employee[];
  userRole: Role;
  userEmail: string;
  addNotification: (message: string, type?: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ projects, setProjects, employees, userRole, userEmail, addNotification }) => {
  const [showLaunchModal, setShowLaunchModal] = useState(false);
  const [personnelSearch, setPersonnelSearch] = useState('');
  const [newProject, setNewProject] = useState<Partial<Project>>({
    name: '', description: '', status: 'in-progress', assignedTo: [], dueDate: ''
  });

  const currentUser = employees.find(e => e.email.toLowerCase() === userEmail.toLowerCase()) || employees[0];
  const myProjects = (userRole === 'SUPER_ADMIN' || userRole === 'HR_ADMIN' || userRole === 'MANAGER') ? projects : projects.filter(p => p.assignedTo.includes(currentUser.id));
  const [activeProj, setActiveProj] = useState<Project | null>(myProjects[0] || null);

  const toggleEmployee = (empId: string) => {
    setNewProject(prev => {
      const current = prev.assignedTo || [];
      if (current.includes(empId)) {
        return { ...prev, assignedTo: current.filter(id => id !== empId) };
      } else {
        return { ...prev, assignedTo: [...current, empId] };
      }
    });
  };

  const handleLaunchInitiative = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name || !newProject.dueDate) return;

    const project: Project = {
      id: `p${Date.now()}`,
      name: newProject.name!,
      description: newProject.description || '',
      status: 'in-progress',
      assignedTo: newProject.assignedTo && newProject.assignedTo.length > 0 ? newProject.assignedTo : [currentUser.id],
      dueDate: newProject.dueDate!,
      tasks: []
    };

    setProjects([project, ...projects]);
    setShowLaunchModal(false);
    setActiveProj(project);
    addNotification('Project initiative launched and personnel deployed.', 'success');
    setNewProject({ name: '', description: '', status: 'in-progress', assignedTo: [], dueDate: '' });
    setPersonnelSearch('');
  };

  const filteredPersonnel = employees.filter(emp => 
    emp.name.toLowerCase().includes(personnelSearch.toLowerCase()) ||
    emp.department.toLowerCase().includes(personnelSearch.toLowerCase())
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Project Streams</h1>
          <p className="text-slate-500 mt-1 font-medium">Monitoring operational initiatives and high-level team deployments.</p>
        </div>
        {(userRole === 'HR_ADMIN' || userRole === 'MANAGER') && (
          <button 
            onClick={() => setShowLaunchModal(true)}
            className="bg-indigo-600 text-white px-10 py-4 rounded-[2.5rem] font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-600/30 hover:-translate-y-1"
          >
            <Plus size={18} strokeWidth={3} /> Launch Initiative
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between px-4">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Operational Queue ({myProjects.length})</h2>
            <Layers size={16} className="text-slate-300" />
          </div>
          
          <div className="space-y-6">
            {myProjects.length === 0 ? (
              <div className="bg-white p-24 rounded-[3rem] border border-slate-200 text-center text-slate-300 italic font-bold">
                Queue empty. No active streams found.
              </div>
            ) : (
              myProjects.map(p => (
                <div 
                  key={p.id} onClick={() => setActiveProj(p)}
                  className={`p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer relative overflow-hidden group ${
                    activeProj?.id === p.id ? 'border-indigo-600 bg-white shadow-2xl scale-[1.02]' : 'border-slate-100 bg-white hover:border-indigo-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-4 rounded-2xl ${activeProj?.id === p.id ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600'} transition-all`}>
                      <Zap size={20} />
                    </div>
                    <span className="bg-slate-100 px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-600 border border-slate-200">
                      {p.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">{p.name}</h3>
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-50">
                    <div className="flex -space-x-3">
                      {p.assignedTo.slice(0, 4).map(id => (
                        <img key={id} src={employees.find(x => x.id === id)?.avatar} className="w-10 h-10 rounded-xl border-4 border-white shadow-md" alt="" />
                      ))}
                      {p.assignedTo.length > 4 && (
                        <div className="w-10 h-10 rounded-xl bg-slate-900 border-4 border-white shadow-md flex items-center justify-center text-[10px] font-black text-white">
                          +{p.assignedTo.length - 4}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                      <Calendar size={14} className="text-indigo-600" />
                      {p.dueDate}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          {activeProj ? (
            <div className="bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-xl sticky top-24 animate-in slide-in-from-right-10 duration-700">
              <div className="flex items-center gap-3 mb-8 text-indigo-600">
                <Target size={22} strokeWidth={3} />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Tactical Overview</span>
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tighter">{activeProj.name}</h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-12 font-medium">{activeProj.description}</p>

              <div className="space-y-10">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Users size={14} /> Assigned Personnel ({activeProj.assignedTo.length})
                  </h4>
                  <div className="h-px bg-slate-100 flex-1 ml-6"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {activeProj.assignedTo.map(id => {
                    const emp = employees.find(e => e.id === id);
                    if (!emp) return null;
                    return (
                      <div key={id} className="flex items-center gap-5 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-indigo-200 transition-all group">
                        <img src={emp.avatar} className="w-12 h-12 rounded-2xl shadow-sm border-2 border-white group-hover:scale-110 transition-transform" alt="" />
                        <div className="min-w-0">
                          <p className="font-black text-sm text-slate-900 truncate">{emp.name}</p>
                          <p className="text-[9px] text-indigo-600 uppercase font-black tracking-widest mt-1 bg-white px-2 py-0.5 rounded-lg w-fit border border-indigo-50 shadow-sm">{emp.department}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-24 text-center bg-white rounded-[4rem] border border-dashed border-slate-300">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8">
                <Briefcase size={40} className="text-slate-200" />
              </div>
              <p className="text-2xl font-black text-slate-300 tracking-tight uppercase">Strategic Selection Required</p>
              <p className="text-sm text-slate-400 mt-2 font-medium">Select a project stream from the queue to view telemetry.</p>
            </div>
          )}
        </div>
      </div>

      {showLaunchModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl z-[500] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-4xl rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in duration-300 flex flex-col lg:flex-row h-[85vh] lg:h-auto max-h-[90vh]">
            
            {/* Left Column: Core Info */}
            <div className="flex-1 p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-slate-100 overflow-y-auto hide-scrollbar">
              <div className="flex items-center gap-6 mb-12">
                <div className="p-5 bg-indigo-600 rounded-[2rem] text-white shadow-2xl shadow-indigo-600/30">
                  <Rocket size={32} />
                </div>
                <div>
                   <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Initiative Launch</h2>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Deploying new operational stream</p>
                </div>
              </div>

              <form onSubmit={handleLaunchInitiative} className="space-y-10">
                <div className="space-y-4">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Objective Title</label>
                  <input required className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[2rem] font-black text-sm outline-none focus:border-indigo-400 transition-all placeholder:text-slate-300" value={newProject.name} onChange={e => setNewProject({...newProject, name: e.target.value})} placeholder="e.g. Nexus Core Upgrade" />
                </div>
                <div className="space-y-4">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Strategic Goals</label>
                  <textarea className="w-full p-8 bg-slate-50 border border-slate-200 rounded-[2.5rem] text-sm font-bold outline-none focus:border-indigo-400 resize-none h-40 transition-all shadow-inner" value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} placeholder="Define operational objectives..." />
                </div>
                <div className="space-y-4">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Deadline Milestone</label>
                  <div className="relative">
                    <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                    <input type="date" required className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-200 rounded-[2rem] font-black text-sm outline-none focus:border-indigo-400 transition-all" value={newProject.dueDate} onChange={e => setNewProject({...newProject, dueDate: e.target.value})} />
                  </div>
                </div>
                
                <div className="hidden lg:block pt-10">
                   <button type="submit" className="w-full py-8 bg-indigo-600 text-white font-black rounded-[3rem] shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 uppercase tracking-[0.5em] text-xs transition-all hover:-translate-y-1 active:scale-95">Initiate Deployment</button>
                </div>
              </form>
            </div>

            {/* Right Column: Personnel Assignment */}
            <div className="flex-1 p-12 lg:p-16 bg-slate-50/50 flex flex-col min-h-0">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-3">
                    <Users size={20} className="text-indigo-600" /> Personnel Assignment
                  </h3>
                  <button onClick={() => setShowLaunchModal(false)} className="lg:hidden text-slate-400"><X size={32}/></button>
               </div>

               <div className="relative mb-8">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search personnel by name or department..." 
                    className="w-full pl-14 pr-8 py-5 bg-white border border-slate-200 rounded-[2rem] text-sm font-black outline-none focus:border-indigo-400 shadow-sm"
                    value={personnelSearch}
                    onChange={(e) => setPersonnelSearch(e.target.value)}
                  />
               </div>

               <div className="flex-1 overflow-y-auto hide-scrollbar space-y-3 pr-2">
                  {filteredPersonnel.length === 0 ? (
                    <div className="py-20 text-center text-slate-400 italic font-bold">No personnel found.</div>
                  ) : (
                    filteredPersonnel.map(emp => {
                      const isSelected = newProject.assignedTo?.includes(emp.id);
                      return (
                        <div 
                          key={emp.id} 
                          onClick={() => toggleEmployee(emp.id)}
                          className={`p-5 rounded-[2rem] border transition-all cursor-pointer flex items-center justify-between group ${
                            isSelected ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg scale-[1.02]' : 'bg-white text-slate-600 border-slate-100 hover:border-indigo-300'
                          }`}
                        >
                          <div className="flex items-center gap-4 min-w-0">
                             <img src={emp.avatar} className={`w-12 h-12 rounded-2xl border-2 transition-all ${isSelected ? 'border-white/20' : 'border-slate-50'}`} alt="" />
                             <div className="min-w-0">
                                <p className="font-black text-sm truncate uppercase tracking-tight">{emp.name}</p>
                                <p className={`text-[9px] font-black uppercase tracking-widest truncate ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>{emp.department}</p>
                             </div>
                          </div>
                          <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all ${
                            isSelected ? 'bg-white text-indigo-600 border-white' : 'bg-slate-50 text-transparent border-slate-100 group-hover:border-indigo-200'
                          }`}>
                             <Check size={16} strokeWidth={4} />
                          </div>
                        </div>
                      );
                    })
                  )}
               </div>

               <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Selected: <span className="text-indigo-600 ml-1">{newProject.assignedTo?.length || 0} Operators</span>
                  </p>
                  <button onClick={() => setShowLaunchModal(false)} className="text-slate-400 hover:text-slate-900 text-[10px] font-black uppercase tracking-widest hidden lg:block">Cancel</button>
               </div>

               <div className="lg:hidden mt-8">
                  <button onClick={handleLaunchInitiative} className="w-full py-6 bg-indigo-600 text-white font-black rounded-3xl shadow-2xl shadow-indigo-600/30 uppercase tracking-[0.4em] text-[10px]">Initiate Deployment</button>
               </div>
            </div>
            
            <button onClick={() => setShowLaunchModal(false)} className="absolute top-8 right-8 hidden lg:flex items-center justify-center w-12 h-12 bg-slate-100 text-slate-400 rounded-2xl hover:bg-slate-900 hover:text-white transition-all">
              <X size={24} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
