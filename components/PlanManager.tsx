import React, { useState } from 'react';
import { Employee, MatrixZone } from '../types';
import { Edit, FileText } from 'lucide-react';

interface PlanManagerProps {
  employees: Employee[];
  onUpdatePlan: (id: string, plan: string) => void;
}

const PlanManager: React.FC<PlanManagerProps> = ({ employees, onUpdatePlan }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempPlan, setTempPlan] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const startEdit = (emp: Employee) => {
    setEditingId(emp.id);
    setTempPlan(emp.developmentPlan || '');
  };

  const saveEdit = () => {
    if (editingId) {
      onUpdatePlan(editingId, tempPlan);
      setEditingId(null);
      setTempPlan('');
    }
  };

  const getGuidance = (zone: MatrixZone) => {
    switch (zone) {
      case MatrixZone.STAR: return "เน้นรักษา (Retain) และส่งเสริมให้เป็นผู้นำ มอบหมายงานท้าทาย";
      case MatrixZone.POTENTIAL: return "เน้นพัฒนาทักษะ (Upskill) และ Coaching ด้านเทคนิคเพิ่มเติม";
      case MatrixZone.DISENGAGED: return "เน้นปรับทัศนคติ (Motivate) ค้นหาสาเหตุ และสร้าง Engagement";
      case MatrixZone.CRITICAL: return "พิจารณาแผนปรับปรุงประสิทธิภาพ (PIP) หรือโยกย้ายตำแหน่ง";
    }
  };

  const filteredEmployees = employees.filter(e => 
    e.name.includes(searchTerm) || e.department.includes(searchTerm)
  );

  return (
    <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
      <div className="p-6 border-b flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
             <h2 className="text-xl font-bold text-gray-800">แผนพัฒนารายบุคคล (IDP)</h2>
             <p className="text-gray-500 text-sm">จัดการแผนพัฒนาตามกลุ่มศักยภาพ (Action Plan by Quadrant)</p>
        </div>
        <input 
            type="text" 
            placeholder="ค้นหาชื่อ หรือ แผนก..." 
            className="border p-2 rounded-lg w-full md:w-64 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-700 uppercase font-semibold">
            <tr>
              <th className="px-6 py-3">พนักงาน</th>
              <th className="px-6 py-3">ผลประเมิน</th>
              <th className="px-6 py-3">คำแนะนำเบื้องต้น</th>
              <th className="px-6 py-3 w-1/3">แผนพัฒนา (IDP)</th>
              <th className="px-6 py-3 text-right">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredEmployees.map((emp) => (
              <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{emp.name}</div>
                  <div className="text-xs text-gray-500">{emp.position}</div>
                  <div className="text-xs text-gray-400">{emp.department}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${emp.zone === MatrixZone.STAR ? 'bg-green-100 text-green-800' : 
                      emp.zone === MatrixZone.POTENTIAL ? 'bg-yellow-100 text-yellow-800' :
                      emp.zone === MatrixZone.DISENGAGED ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'}`}>
                    {emp.zone}
                  </span>
                  <div className="mt-1 text-xs">Cap: {emp.capabilityAvg} | Com: {emp.commitmentAvg}</div>
                </td>
                <td className="px-6 py-4 text-gray-500 italic">
                   {getGuidance(emp.zone)}
                </td>
                <td className="px-6 py-4">
                  {editingId === emp.id ? (
                    <textarea 
                        className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        rows={3}
                        value={tempPlan}
                        onChange={e => setTempPlan(e.target.value)}
                        placeholder="ระบุแผนพัฒนา..."
                    />
                  ) : (
                    <div className="text-gray-700 whitespace-pre-wrap">
                        {emp.developmentPlan || <span className="text-gray-400">- ยังไม่มีแผน -</span>}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                    {editingId === emp.id ? (
                        <div className="flex justify-end gap-2">
                            <button onClick={saveEdit} className="text-green-600 hover:text-green-800 font-medium text-xs">บันทึก</button>
                            <button onClick={() => setEditingId(null)} className="text-gray-500 hover:text-gray-700 font-medium text-xs">ยกเลิก</button>
                        </div>
                    ) : (
                        <button onClick={() => startEdit(emp)} className="text-indigo-600 hover:text-indigo-900 flex items-center justify-end gap-1 ml-auto">
                            <Edit size={16} />
                            <span className="text-xs">แก้ไข</span>
                        </button>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlanManager;