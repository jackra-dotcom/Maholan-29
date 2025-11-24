import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import MatrixChart from './components/MatrixChart';
import AssessmentForm from './components/AssessmentForm';
import PlanManager from './components/PlanManager';
import EmployeeManager from './components/EmployeeManager';
import { Employee, MatrixZone, Department } from './types';
import { generateMockEmployees } from './constants';
import { Users, TrendingUp, AlertTriangle, Star, Calendar } from 'lucide-react';

const MONTHS = [
  { value: 'All', label: 'ทุกเดือน (All)' },
  { value: '1', label: 'มกราคม (Jan)' },
  { value: '2', label: 'กุมภาพันธ์ (Feb)' },
  { value: '3', label: 'มีนาคม (Mar)' },
  { value: '4', label: 'เมษายน (Apr)' },
  { value: '5', label: 'พฤษภาคม (May)' },
  { value: '6', label: 'มิถุนายน (Jun)' },
  { value: '7', label: 'กรกฎาคม (Jul)' },
  { value: '8', label: 'สิงหาคม (Aug)' },
  { value: '9', label: 'กันยายน (Sep)' },
  { value: '10', label: 'ตุลาคม (Oct)' },
  { value: '11', label: 'พฤศจิกายน (Nov)' },
  { value: '12', label: 'ธันวาคม (Dec)' },
];

const YEARS = [
  { value: 'All', label: 'ทุกปี (All)' },
  { value: '2024', label: '2024' },
  { value: '2025', label: '2025' },
];

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  
  // Filters
  const [filterDept, setFilterDept] = useState<string>('All');
  const [filterMonth, setFilterMonth] = useState<string>('All');
  const [filterYear, setFilterYear] = useState<string>('2025');

  // Initial Data Load
  useEffect(() => {
    const data = generateMockEmployees();
    setEmployees(data);
  }, []);

  const handleAddEmployee = (emp: Employee) => {
    setEmployees(prev => [emp, ...prev]);
    // If coming from Assessment form, go to dashboard
    // If coming from Employee Manager, stay there (logic handled in activePage)
    if (activePage === 'assessment') {
        setActivePage('dashboard');
    }
  };

  const handleEditEmployee = (updatedEmp: Employee) => {
    setEmployees(prev => prev.map(e => e.id === updatedEmp.id ? updatedEmp : e));
  };

  const handleDeleteEmployee = (id: string) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
    if (selectedEmployee?.id === id) {
        setSelectedEmployee(null);
    }
  };

  const handleUpdatePlan = (id: string, plan: string) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, developmentPlan: plan } : e));
  };

  // Filter Logic
  const filteredEmployees = employees.filter(e => {
    const eDate = new Date(e.date);
    const eYear = eDate.getFullYear().toString();
    const eMonth = (eDate.getMonth() + 1).toString();

    const matchDept = filterDept === 'All' || e.department === filterDept;
    const matchYear = filterYear === 'All' || eYear === filterYear;
    const matchMonth = filterMonth === 'All' || eMonth === filterMonth;

    return matchDept && matchYear && matchMonth;
  });

  // Stats
  const stats = {
    total: filteredEmployees.length,
    star: filteredEmployees.filter(e => e.zone === MatrixZone.STAR).length,
    potential: filteredEmployees.filter(e => e.zone === MatrixZone.POTENTIAL).length,
    critical: filteredEmployees.filter(e => e.zone === MatrixZone.CRITICAL).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activePage={activePage} onChangePage={setActivePage} />
      
      <main className="ml-64 p-8">
        {/* Header Area */}
        <header className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8">
           <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {activePage === 'dashboard' && 'ภาพรวมผลการประเมิน (Dashboard)'}
                {activePage === 'employees' && 'บริหารจัดการพนักงาน (Employee Management)'}
                {activePage === 'assessment' && 'บันทึกการประเมิน (New Assessment)'}
                {activePage === 'idp' && 'แผนพัฒนาบุคลากร (IDP)'}
              </h1>
              <p className="text-gray-500 text-sm mt-1">Maholan Company Limited</p>
           </div>
           
           {activePage === 'dashboard' && (
              <div className="flex flex-wrap gap-2">
                 <div className="flex flex-col">
                    <label className="text-xs text-gray-500 font-medium ml-1 mb-1">Year</label>
                    <select 
                      className="bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      value={filterYear}
                      onChange={(e) => setFilterYear(e.target.value)}
                    >
                      {YEARS.map(y => <option key={y.value} value={y.value}>{y.label}</option>)}
                    </select>
                 </div>
                 
                 <div className="flex flex-col">
                    <label className="text-xs text-gray-500 font-medium ml-1 mb-1">Month</label>
                    <select 
                      className="bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      value={filterMonth}
                      onChange={(e) => setFilterMonth(e.target.value)}
                    >
                      {MONTHS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                    </select>
                 </div>

                 <div className="flex flex-col">
                    <label className="text-xs text-gray-500 font-medium ml-1 mb-1">Department</label>
                    <select 
                      className="bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      value={filterDept}
                      onChange={(e) => setFilterDept(e.target.value)}
                    >
                      <option value="All">ทุกแผนก (All Dept)</option>
                      {Object.values(Department).map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                 </div>
              </div>
           )}
        </header>

        {/* Content Area */}
        {activePage === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Users size={24} /></div>
                    <div><p className="text-sm text-gray-500">พนักงานทั้งหมด</p><p className="text-2xl font-bold text-gray-800">{stats.total}</p></div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg"><Star size={24} /></div>
                    <div><p className="text-sm text-gray-500">Star (A)</p><p className="text-2xl font-bold text-gray-800">{stats.star}</p></div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg"><TrendingUp size={24} /></div>
                    <div><p className="text-sm text-gray-500">Potential (B)</p><p className="text-2xl font-bold text-gray-800">{stats.potential}</p></div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-red-100 text-red-600 rounded-lg"><AlertTriangle size={24} /></div>
                    <div><p className="text-sm text-gray-500">Critical (C)</p><p className="text-2xl font-bold text-gray-800">{stats.critical}</p></div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart Section */}
                <div className="lg:col-span-2">
                    <MatrixChart employees={filteredEmployees} onSelectEmployee={setSelectedEmployee} />
                    <div className="mt-4 text-center text-xs text-gray-400">
                        * Click on a dot to view employee details
                    </div>
                </div>

                {/* Detail Panel */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-fit">
                    {selectedEmployee ? (
                        <div>
                            <div className="flex justify-between items-start border-b pb-4 mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{selectedEmployee.name}</h3>
                                    <p className="text-sm text-gray-500">{selectedEmployee.position}</p>
                                    <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded mt-1 inline-block">{selectedEmployee.department}</span>
                                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                                      <Calendar size={12} />
                                      {new Date(selectedEmployee.date).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric'})}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white 
                                        ${selectedEmployee.zone === MatrixZone.STAR ? 'bg-green-500' : 
                                          selectedEmployee.zone === MatrixZone.POTENTIAL ? 'bg-yellow-500' :
                                          selectedEmployee.zone === MatrixZone.DISENGAGED ? 'bg-orange-500' : 'bg-red-500'}`}>
                                        {selectedEmployee.zone}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span>Commitment (X)</span>
                                        <span className="font-bold">{selectedEmployee.commitmentAvg}/10</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${selectedEmployee.commitmentAvg * 10}%` }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span>Capability (Y)</span>
                                        <span className="font-bold">{selectedEmployee.capabilityAvg}/10</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-green-600 h-2 rounded-full" style={{ width: `${selectedEmployee.capabilityAvg * 10}%` }}></div>
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-3 rounded-lg mt-4">
                                    <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Action Plan</p>
                                    <p className="text-sm text-gray-800 italic">
                                        {selectedEmployee.developmentPlan || "No specific plan assigned."}
                                    </p>
                                    <button onClick={() => setActivePage('idp')} className="text-xs text-indigo-600 hover:underline mt-2 block">
                                        Edit Plan &rarr;
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 min-h-[300px]">
                            <Users size={48} className="mb-4 opacity-20" />
                            <p>Select an employee from the matrix</p>
                        </div>
                    )}
                </div>
            </div>
          </div>
        )}

        {activePage === 'employees' && (
            <EmployeeManager 
                employees={employees} 
                onAdd={handleAddEmployee} 
                onEdit={handleEditEmployee}
                onDelete={handleDeleteEmployee}
            />
        )}

        {activePage === 'assessment' && (
            <AssessmentForm onSave={handleAddEmployee} />
        )}

        {activePage === 'idp' && (
            <PlanManager employees={employees} onUpdatePlan={handleUpdatePlan} />
        )}

      </main>
    </div>
  );
};

export default App;