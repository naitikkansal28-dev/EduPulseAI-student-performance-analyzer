import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { Users, AlertCircle, CheckCircle, Info } from 'lucide-react';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000') + '/api';

const ClassOverview = () => {
  const [stats, setStats] = useState({
    total: 0,
    highRisk: 0,
    mediumRisk: 0,
    lowRisk: 0,
    avgAttendance: 0
  });

  useEffect(() => {
    fetchClassStats();
  }, []);

  const fetchClassStats = async () => {
    try {
      const resp = await axios.get(`${API_BASE}/students/`);
      const students = resp.data;
      
      let high = 0, med = 0, low = 0, totalAtt = 0;
      
      const predictions = await Promise.all(students.map(s => 
        axios.get(`${API_BASE}/students/${s.id}/predict_performance/`)
      ));

      predictions.forEach(p => {
        const risk = p.data.risk_level.toLowerCase();
        if (risk === 'high') high++;
        else if (risk === 'medium') med++;
        else low++;
        totalAtt += p.data.attendance;
      });

      setStats({
        total: students.length,
        highRisk: high,
        mediumRisk: med,
        lowRisk: low,
        avgAttendance: totalAtt / (students.length || 1)
      });
    } catch (err) {
      console.error("Error fetching class stats:", err);
    }
  };

  const riskData = [
    { name: 'High Risk', value: stats.highRisk, color: '#ef4444' },
    { name: 'Medium Risk', value: stats.mediumRisk, color: '#f59e0b' },
    { name: 'Low Risk', value: stats.lowRisk, color: '#10b981' },
  ];

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      <div className="row g-4 mt-5">
        <div className="col-md-3">
          <div className="card p-4 text-center">
            <Users size={32} className="text-primary mb-2 mx-auto" />
            <h2 className="fw-bold">{stats.total}</h2>
            <p className="text-secondary mb-0">Total Students</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-4 text-center border-start border-danger border-5">
            <AlertCircle size={32} className="text-danger mb-2 mx-auto" />
            <h2 className="fw-bold">{stats.highRisk}</h2>
            <p className="text-secondary mb-0">High Risk Students</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-4 text-center border-start border-success border-5">
            <CheckCircle size={32} className="text-success mb-2 mx-auto" />
            <h2 className="fw-bold">{stats.avgAttendance.toFixed(1)}%</h2>
            <p className="text-secondary mb-0">Avg. Attendance</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-4 text-center bg-primary text-white">
            <Info size={32} className="mb-2 mx-auto" />
            <h2 className="fw-bold">Class Pulse</h2>
            <p className="opacity-75 mb-0">Academic Year 26-27</p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-4" style={{height: '400px'}}>
            <h5 className="mb-4">Risk Distribution</h5>
            <ResponsiveContainer width="100%" height="90%">
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="d-flex justify-content-center gap-3 mt-2">
                {riskData.map(entry => (
                    <div key={entry.name} className="small d-flex align-items-center">
                        <div style={{width: 12, height: 12, backgroundColor: entry.color, borderRadius: '2px', marginRight: 5}}></div>
                        {entry.name}
                    </div>
                ))}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-4" style={{height: '400px'}}>
            <h5 className="mb-4">Student Comparison (Predicted vs Component Avg)</h5>
            <div className="d-flex align-items-center justify-content-center h-100 text-muted">
                <p>Detailed class analytics would show regression trends here.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassOverview;
