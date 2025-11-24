import React, { useState } from 'react';
import { Department, Employee, MatrixZone } from '../types';
import { Edit, Trash2, Plus, Search, X, Save } from 'lucide-react';
import { calculateZone } from '../constants';

interface EmployeeManagerProps {
  employees: Employee[];
  onAdd: (emp: Employee) => void;
  onEdit: (emp: Employee) => void;
  onDelete: (id: string) => void;
}

const EmployeeManager: React.FC<EmployeeManagerProps> = ({ employees, onAdd, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [department, setDepartment] = useState<Department>(Department.DATA_ENG);

  const filteredEmployees = employees.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingId(null);
    setName('');
    setPosition('');
    setDepartment(Department.DATA_ENG);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (emp: Employee) => {
    setEditingId(emp.id);
    setName(emp.name);
    setPosition(emp.position);
    setDepartment(emp.department);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      // Update existing
      const existingEmp = employees.find(emp => emp.id === editingId);
      if (existingEmp) {
        const updatedEmp: Employee = {
          ...existingEmp,
          name,
          position,
          department
        };
        onEdit(updatedEmp);
      }
    } else {
      // Create new (Empty Scores)
      const newEmp: Employee = {
        id: `EMP-${Date.now()}`,
        name,
        position,
        department,
        evaluator: '-',
        date: new Date().toISOString().split('T')[0],
        commitmentScores: [0,0,0,0,0],
        capabilityScores: [0,0,0,0,0],
        commitmentAvg: 0,
        capabilityAvg: 0,
        zone: MatrixZone.CRITICAL, // Default until assessed
        developmentPlan: ''
      };
      onAdd(newEmp);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('คุณแน่ใจหรือไม่ที่จะลบข้อมูลพนักงานรายนี้?')) {
        onDelete(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
         <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            <input 
                type="text" 
                placeholder="ค้นหาชื่อ, ตำแหน่ง หรือแผนก..." 
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
            />
         </div>
         <button 
            onClick={handleOpenAdd}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm"
         >
            <Plus size={20} />
            เพิ่มพนักงานใหม่
         </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-gray-700 uppercase font-semibold">
                    <tr>
                        <th className="px-6 py-4">ID</th>
                        <th className="px-6 py-4">ชื่อ-นามสกุล</th>
                        <th className="px-6 py-4">ตำแหน่ง</th>
                        <th className="px-6 py-4">แผนก</th>
                        <th className="px-6 py-4 text-center">สถานะประเมิน</th>
                        <th className="px-6 py-4 text-right">จัดการ</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {filteredEmployees.length > 0 ? (
                        filteredEmployees.map((emp) => (
                            <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-mono text-xs">{emp.id}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">{emp.name}</td>
                                <td className="px-6 py-4">{emp.position}</td>
                                <td className="px-6 py-4">
                                    <span className="inline-block px-2 py-1 bg-gray-100 rounded text-xs">
                                        {emp.department}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    {emp.evaluator !== '-' ? (
                                        <span className="text-green-600 font-medium text-xs">ประเมินแล้ว</span>
                                    ) : (
                                        <span className="text-gray-400 text-xs">รอการประเมิน</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-3">
                                        <button 
                                            onClick={() => handleOpenEdit(emp)}
                                            className="text-indigo-600 hover:text-indigo-900 transition-colors"
                                            title="แก้ไขข้อมูล"
                                        >
                                            <Edit size={18} />
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(emp.id)}
                                            className="text-red-500 hover:text-red-700 transition-colors"
                                            title="ลบข้อมูล"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                                ไม่พบข้อมูลพนักงาน
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center p-4 border-b">
                    <h3 className="text-lg font-bold text-gray-800">
                        {editingId ? 'แก้ไขข้อมูลพนักงาน' : 'เพิ่มพนักงานใหม่'}
                    </h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                        <X size={20} />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล</label>
                        <input 
                            required
                            type="text" 
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="ระบุชื่อจริง นามสกุล"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่ง</label>
                        <input 
                            required
                            type="text" 
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={position}
                            onChange={e => setPosition(e.target.value)}
                            placeholder="เช่น Senior Engineer"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">แผนก (Department)</label>
                        <select 
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={department}
                            onChange={e => setDepartment(e.target.value as Department)}
                        >
                            {Object.values(Department).map(d => (
                                <option key={d} value={d}>{d}</option>
                            ))}
                        </select>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button 
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                        >
                            ยกเลิก
                        </button>
                        <button 
                            type="submit"
                            className="flex-1 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 shadow-md flex justify-center items-center gap-2"
                        >
                            <Save size={18} />
                            บันทึก
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManager;