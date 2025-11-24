import React from 'react';
import { LayoutDashboard, FilePlus2, ListTodo, Users, FolderKanban } from 'lucide-react';

interface SidebarProps {
  activePage: string;
  onChangePage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onChangePage }) => {
  const menuItems = [
    { id: 'dashboard', label: 'ภาพรวม (Dashboard)', icon: LayoutDashboard },
    { id: 'employees', label: 'ข้อมูลพนักงาน (Employees)', icon: Users },
    { id: 'assessment', label: 'แบบประเมิน (Form)', icon: FilePlus2 },
    { id: 'idp', label: 'แผนพัฒนา (IDP)', icon: ListTodo },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 flex flex-col shadow-xl">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold tracking-wider text-indigo-400">MAHOLAN</h1>
        <p className="text-xs text-slate-400 mt-1">Talent Matrix 2025</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2 mt-4">
        {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
                <button
                    key={item.id}
                    onClick={() => onChangePage(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 
                        ${isActive 
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                >
                    <Icon size={20} />
                    <span className="text-sm font-medium">{item.label}</span>
                </button>
            );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold">HR</div>
            <div>
                <p className="text-sm font-medium text-white">HR Manager</p>
                <p className="text-xs text-slate-500">Admin View</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;