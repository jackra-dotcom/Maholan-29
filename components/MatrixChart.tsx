import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, ReferenceArea, Cell } from 'recharts';
import { Employee, MatrixZone, ChartDataPoint, Department } from '../types';

interface MatrixChartProps {
  employees: Employee[];
  onSelectEmployee: (emp: Employee) => void;
}

const MatrixChart: React.FC<MatrixChartProps> = ({ employees, onSelectEmployee }) => {
  
  const data: ChartDataPoint[] = employees.map(e => ({
    x: e.commitmentAvg, // X is now Commitment
    y: e.capabilityAvg, // Y is now Capability
    z: 1,
    name: e.name,
    department: e.department,
    id: e.id,
    zone: e.zone
  }));

  const getColor = (zone: MatrixZone) => {
    switch(zone) {
      case MatrixZone.STAR: return "#10b981"; // Emerald 500
      case MatrixZone.POTENTIAL: return "#f59e0b"; // Amber 500
      case MatrixZone.DISENGAGED: return "#f97316"; // Orange 500
      case MatrixZone.CRITICAL: return "#ef4444"; // Red 500
      default: return "#6b7280";
    }
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg">
          <p className="font-bold text-gray-800">{data.name}</p>
          <p className="text-xs text-gray-500">{data.department}</p>
          <div className="mt-2 text-sm">
            <p>Commitment (X): <span className="font-semibold">{data.x}</span></p>
            <p>Capability (Y): <span className="font-semibold">{data.y}</span></p>
          </div>
          <p className={`mt-1 text-xs font-bold px-2 py-0.5 rounded w-fit text-white`} style={{backgroundColor: getColor(data.zone)}}>
            {data.zone}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-[500px] relative bg-white rounded-xl border border-gray-200 p-4">
      {/* Quadrant Labels Background */}
      <div className="absolute inset-0 pointer-events-none z-0 grid grid-cols-2 grid-rows-2 p-12">
         {/* Top Left: High Cap (Y), Low Com (X) -> Disengaged */}
         <div className="flex items-start justify-start p-4 border-r border-b border-gray-100 bg-orange-50/30">
            <span className="text-orange-700 font-bold text-sm opacity-50 uppercase tracking-wider">Disengaged (B)</span>
         </div>
         {/* Top Right: High Cap (Y), High Com (X) -> Star */}
         <div className="flex items-start justify-end p-4 border-b border-gray-100 bg-green-50/30">
            <span className="text-green-700 font-bold text-sm opacity-50 uppercase tracking-wider">Star (A)</span>
         </div>
         {/* Bottom Left: Low Cap (Y), Low Com (X) -> Critical */}
         <div className="flex items-end justify-start p-4 border-r border-gray-100 bg-red-50/30">
            <span className="text-red-700 font-bold text-sm opacity-50 uppercase tracking-wider">Critical (C)</span>
         </div>
         {/* Bottom Right: Low Cap (Y), High Com (X) -> Potential */}
         <div className="flex items-end justify-end p-4 bg-yellow-50/30">
            <span className="text-yellow-700 font-bold text-sm opacity-50 uppercase tracking-wider">Potential (B)</span>
         </div>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis 
            type="number" 
            dataKey="x" 
            name="Commitment" 
            domain={[0, 10]} 
            tickCount={11}
            label={{ value: 'Commitment (ความมุ่งมั่น)', position: 'bottom', offset: 0 }} 
          />
          <YAxis 
            type="number" 
            dataKey="y" 
            name="Capability" 
            domain={[0, 10]} 
            tickCount={11}
            label={{ value: 'Capability (ความสามารถ)', angle: -90, position: 'left' }} 
          />
          
          {/* Center Divider Lines */}
          <ReferenceLine x={6} stroke="#374151" strokeWidth={2} strokeDasharray="5 5" />
          <ReferenceLine y={6} stroke="#374151" strokeWidth={2} strokeDasharray="5 5" />

          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
          
          <Scatter 
            name="Employees" 
            data={data} 
            fill="#8884d8" 
            onClick={(data) => {
                const emp = employees.find(e => e.id === data.id);
                if (emp) onSelectEmployee(emp);
            }}
            cursor="pointer"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(entry.zone)} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MatrixChart;