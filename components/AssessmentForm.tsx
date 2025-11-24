import React, { useState } from 'react';
import { Department, Employee } from '../types';
import { CORE_CRITERIA, DEPARTMENT_CRITERIA, calculateZone } from '../constants';
import { Save, Paperclip, FileText } from 'lucide-react';

interface AssessmentFormProps {
  onSave: (employee: Employee) => void;
}

const AssessmentForm: React.FC<AssessmentFormProps> = ({ onSave }) => {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [department, setDepartment] = useState<Department>(Department.DATA_ENG);
  const [evaluator, setEvaluator] = useState('');
  
  // Scores
  const [comScores, setComScores] = useState<number[]>([0,0,0,0,0]);
  const [capScores, setCapScores] = useState<number[]>([0,0,0,0,0]);

  // Remarks
  const [comRemarks, setComRemarks] = useState<string[]>(Array(5).fill(''));
  const [capRemarks, setCapRemarks] = useState<string[]>(Array(5).fill(''));

  // Attachments (Storing filenames for display)
  const [comFiles, setComFiles] = useState<string[]>(Array(5).fill(''));
  const [capFiles, setCapFiles] = useState<string[]>(Array(5).fill(''));

  const currentDeptCriteria = DEPARTMENT_CRITERIA.find(d => d.dept === department);

  // --- Handlers for Commitment Section ---
  const handleComScoreChange = (index: number, val: string) => {
    const newScores = [...comScores];
    newScores[index] = val === '' ? 0 : Math.min(10, Math.max(0, Number(val)));
    setComScores(newScores);
  };
  const handleComRemarkChange = (index: number, val: string) => {
    const newRemarks = [...comRemarks];
    newRemarks[index] = val;
    setComRemarks(newRemarks);
  };
  const handleComFileChange = (index: number, files: FileList | null) => {
    if (files && files.length > 0) {
        const newFiles = [...comFiles];
        // Store comma separated names if multiple
        newFiles[index] = Array.from(files).map(f => f.name).join(', ');
        setComFiles(newFiles);
    }
  };

  // --- Handlers for Capability Section ---
  const handleCapScoreChange = (index: number, val: string) => {
    const newScores = [...capScores];
    newScores[index] = val === '' ? 0 : Math.min(10, Math.max(0, Number(val)));
    setCapScores(newScores);
  };
  const handleCapRemarkChange = (index: number, val: string) => {
    const newRemarks = [...capRemarks];
    newRemarks[index] = val;
    setCapRemarks(newRemarks);
  };
  const handleCapFileChange = (index: number, files: FileList | null) => {
    if (files && files.length > 0) {
        const newFiles = [...capFiles];
        newFiles[index] = Array.from(files).map(f => f.name).join(', ');
        setCapFiles(newFiles);
    }
  };

  const calculateTotal = (scores: number[]) => {
    const sum = scores.reduce((a, b) => a + b, 0);
    return parseFloat((sum / 5).toFixed(2));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const comAvg = calculateTotal(comScores);
    const capAvg = calculateTotal(capScores);
    
    const newEmployee: Employee = {
      id: `NEW-${Date.now()}`,
      name,
      position,
      department,
      evaluator,
      date: new Date().toISOString().split('T')[0],
      commitmentScores: comScores,
      capabilityScores: capScores,
      commitmentRemarks: comRemarks,
      capabilityRemarks: capRemarks,
      commitmentAttachments: comFiles,
      capabilityAttachments: capFiles,
      commitmentAvg: comAvg,
      capabilityAvg: capAvg,
      zone: calculateZone(capAvg, comAvg),
      developmentPlan: ''
    };

    onSave(newEmployee);
    
    // Reset Form
    setName('');
    setPosition('');
    setComScores([0,0,0,0,0]);
    setCapScores([0,0,0,0,0]);
    setComRemarks(Array(5).fill(''));
    setCapRemarks(Array(5).fill(''));
    setComFiles(Array(5).fill(''));
    setCapFiles(Array(5).fill(''));
    
    alert('บันทึกข้อมูลและเอกสารประกอบเรียบร้อย!');
  };

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">แบบฟอร์มประเมินจัดกลุ่มพนักงาน (Employee Matrix)</h2>
        <p className="text-gray-500 text-sm mt-1">กรอกข้อมูลตามความเป็นจริง คะแนนเต็มข้อละ 10 คะแนน พร้อมแนบหลักฐานถ้ามี</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section 1: General Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล</label>
            <input required type="text" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" value={name} onChange={e => setName(e.target.value)} placeholder="ระบุชื่อพนักงาน" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่ง</label>
            <input required type="text" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" value={position} onChange={e => setPosition(e.target.value)} placeholder="ระบุตำแหน่ง" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">กลุ่มงาน (Department)</label>
            <select className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" value={department} onChange={e => setDepartment(e.target.value as Department)}>
              {Object.values(Department).map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">ผู้ประเมิน</label>
             <input required type="text" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" value={evaluator} onChange={e => setEvaluator(e.target.value)} placeholder="ชื่อหัวหน้างาน" />
          </div>
        </div>

        {/* Section 2: Commitment */}
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
            <div className="flex justify-between items-center mb-4">
                 <h3 className="text-lg font-semibold text-blue-900">ส่วนที่ 2: ความมุ่งมั่น (Commitment Assessment)</h3>
                 <span className="text-sm bg-white px-3 py-1 rounded-full shadow-sm font-bold text-blue-600">Score: {calculateTotal(comScores)}/10</span>
            </div>
            
            <div className="space-y-6">
                {CORE_CRITERIA.map((c, idx) => (
                    <div key={c.id} className="bg-white p-5 rounded-lg shadow-sm border border-blue-100">
                        {/* Row 1: Criteria & Score */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                            <div className="flex-1">
                                <p className="font-medium text-gray-900 text-lg">{c.title}</p>
                                <p className="text-sm text-gray-500 mt-1">{c.description}</p>
                            </div>
                            <div className="w-full sm:w-24 text-center">
                                <label className="text-xs text-gray-500 font-medium mb-1 block">คะแนน (0-10)</label>
                                <input 
                                    type="number" min="0" max="10" 
                                    className="w-full p-2 border border-gray-300 rounded text-center font-mono text-lg font-bold focus:ring-blue-500 focus:border-blue-500 outline-none"
                                    value={comScores[idx] || ''}
                                    onChange={(e) => handleComScoreChange(idx, e.target.value)}
                                />
                            </div>
                        </div>
                        
                        {/* Row 2: Remarks & Files */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                            {/* Remark */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 mb-1 flex items-center gap-1">
                                    <FileText size={14} />
                                    หมายเหตุ / เหตุผลประกอบ (Remark)
                                </label>
                                <textarea 
                                    className="w-full p-2 text-sm border border-gray-200 rounded bg-gray-50 focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                                    rows={2}
                                    placeholder="ระบุเหตุผลประกอบการให้คะแนน..."
                                    value={comRemarks[idx]}
                                    onChange={(e) => handleComRemarkChange(idx, e.target.value)}
                                ></textarea>
                            </div>
                            {/* File Upload */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 mb-1 flex items-center gap-1">
                                    <Paperclip size={14} />
                                    เอกสารแนบ / รูปภาพ (Attachment)
                                </label>
                                <div className="flex items-center gap-2 mt-1">
                                    <label className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-medium py-2 px-3 rounded transition-colors">
                                        เลือกไฟล์
                                        <input 
                                            type="file" 
                                            className="hidden" 
                                            multiple 
                                            accept="image/*,.pdf,.doc,.docx"
                                            onChange={(e) => handleComFileChange(idx, e.target.files)}
                                        />
                                    </label>
                                    <span className="text-xs text-gray-400 truncate flex-1">
                                        {comFiles[idx] || 'ไม่ได้เลือกไฟล์'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Section 3: Capability */}
        <div className="bg-green-50 p-6 rounded-lg border border-green-100">
            <div className="flex justify-between items-center mb-4">
                 <div>
                    <h3 className="text-lg font-semibold text-green-900">ส่วนที่ 3: ความสามารถ (Capability Assessment)</h3>
                    <p className="text-xs text-green-700 mt-1">Focus: {currentDeptCriteria?.focus}</p>
                 </div>
                 <span className="text-sm bg-white px-3 py-1 rounded-full shadow-sm font-bold text-green-600">Score: {calculateTotal(capScores)}/10</span>
            </div>
            
            <div className="space-y-6">
                {currentDeptCriteria?.criteria.map((c, idx) => (
                    <div key={c.id} className="bg-white p-5 rounded-lg shadow-sm border border-green-100">
                        {/* Row 1 */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                            <div className="flex-1">
                                <p className="font-medium text-gray-900 text-lg">{c.title}</p>
                                <p className="text-sm text-gray-500 mt-1">{c.description}</p>
                            </div>
                            <div className="w-full sm:w-24 text-center">
                                <label className="text-xs text-gray-500 font-medium mb-1 block">คะแนน (0-10)</label>
                                <input 
                                    type="number" min="0" max="10" 
                                    className="w-full p-2 border border-gray-300 rounded text-center font-mono text-lg font-bold focus:ring-green-500 focus:border-green-500 outline-none"
                                    value={capScores[idx] || ''}
                                    onChange={(e) => handleCapScoreChange(idx, e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                            {/* Remark */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 mb-1 flex items-center gap-1">
                                    <FileText size={14} />
                                    หมายเหตุ / เหตุผลประกอบ (Remark)
                                </label>
                                <textarea 
                                    className="w-full p-2 text-sm border border-gray-200 rounded bg-gray-50 focus:bg-white focus:ring-1 focus:ring-green-500 outline-none resize-none"
                                    rows={2}
                                    placeholder="ระบุเหตุผลประกอบการให้คะแนน..."
                                    value={capRemarks[idx]}
                                    onChange={(e) => handleCapRemarkChange(idx, e.target.value)}
                                ></textarea>
                            </div>
                            {/* File Upload */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 mb-1 flex items-center gap-1">
                                    <Paperclip size={14} />
                                    เอกสารแนบ / รูปภาพ (Attachment)
                                </label>
                                <div className="flex items-center gap-2 mt-1">
                                    <label className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-medium py-2 px-3 rounded transition-colors">
                                        เลือกไฟล์
                                        <input 
                                            type="file" 
                                            className="hidden" 
                                            multiple 
                                            accept="image/*,.pdf,.doc,.docx"
                                            onChange={(e) => handleCapFileChange(idx, e.target.files)}
                                        />
                                    </label>
                                    <span className="text-xs text-gray-400 truncate flex-1">
                                        {capFiles[idx] || 'ไม่ได้เลือกไฟล์'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="flex justify-end pt-4 border-t">
             <button type="submit" className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg">
                <Save size={20} />
                บันทึกผลการประเมิน
             </button>
        </div>
      </form>
    </div>
  );
};

export default AssessmentForm;