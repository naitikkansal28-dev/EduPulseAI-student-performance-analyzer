import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { 
  TrendingUp, User, AlertTriangle, BookOpen, UserPlus, LogOut, Search, RefreshCw, Layers, LifeBuoy, MessageCircle, ArrowRight, Trophy 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000') + '/api';

const Dashboard = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedStudent = localStorage.getItem('student');
    if (storedStudent) {
      const student = JSON.parse(storedStudent);
      setSelectedStudent(student);
      handleStudentClick(student.id);
    }
  }, []);

  const handleStudentClick = async (id) => {
    setLoading(true);
    try {
      const resp = await axios.get(`${API_BASE}/students/${id}/predict_performance/`);
      setPrediction(resp.data);
    } catch (err) {
      console.error("Error fetching prediction:", err);
    } finally {
      setLoading(false);
    }
  };

  const getAttendanceMarks = (percent) => {
    if (percent >= 95) return 5;
    if (percent >= 90) return 4;
    if (percent >= 85) return 3;
    if (percent >= 80) return 2;
    if (percent >= 75) return 1;
    return 0;
  };

  if (!prediction && loading) return (
    <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center py-5 bg-white">
      <div className="position-relative mb-4">
        <RefreshCw size={80} className="text-primary spinning-slow" />
        <div className="position-absolute top-50 left-50 translate-middle">
            <TrendingUp size={32} className="text-info bounce" />
        </div>
      </div>
      <h3 className="fw-bold animate-fade-in">Synthesizing Your Pulse...</h3>
      <p className="text-muted">Aggregating multi-dimensional academic data</p>
    </div>
  );

  return (
    <div className="dashboard-container container-fluid py-5 px-4 bg-light min-vh-100">
      <div className="row g-4 mt-4">
        <div className="col-12 fade-in-up">
          {prediction ? (
            <div className="row g-4">
              {/* Ultra-Premium Header Card */}
              <div className="col-12">
                <div className="card prediction-card p-5 text-white shadow-lg">
                  <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
                    <div>
                        <div className="d-flex align-items-center gap-3 mb-2">
                            <h1 className="display-4 fw-bold mb-0">{prediction.name}'s Pulse</h1>
                            <span className={`badge rounded-pill px-3 py-2 risk-level risk-${prediction.risk_level.toLowerCase()}`}>
                                {prediction.risk_level} Risk
                            </span>
                        </div>
                        <p className="opacity-75 lead mb-0">Academic Performance Insights • Semester 5 • Section A</p>
                    </div>
                    <div className="text-md-end bg-white bg-opacity-10 p-4 rounded-4 backdrop-blur border border-white border-opacity-10">
                      <div className="small opacity-75 text-uppercase tracking-wider mb-1">Predicted Semester Goal</div>
                      <div className="display-5 fw-bold mb-0">{prediction.predicted_marks}%</div>
                    </div>
                  </div>
                  
                  <div className="row text-center g-4 mt-2">
                    {[
                        { label: 'Avg. Attendance', val: `${prediction.class_avg_attendance}%` },
                        { label: 'Current CGPA', val: selectedStudent?.cgpa || '8.2' },
                    ].map((stat, i) => (
                        <div key={i} className="col-md col-6 border-end border-white border-opacity-10 last-child-no-border">
                            <div className="h2 fw-bold mb-0">{stat.val}</div>
                            <small className="opacity-75 text-uppercase small tracking-tighter" style={{fontSize: '0.7rem'}}>{stat.label}</small>
                        </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subject Breakdown - Premium Tables */}
              <div className="col-lg-8">
                <div className="card glass-card p-4 border-0 shadow-sm h-100">
                    <div className="d-flex justify-content-between align-items-center mb-4 px-2">
                        <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
                            <Layers className="text-primary" /> Term Performance Breakdown
                        </h4>
                        <div className="btn-group">
                            <button className="btn btn-sm btn-outline-primary active rounded-start-pill px-3">Theory</button>
                            <button className="btn btn-sm btn-outline-primary rounded-end-pill px-3">Lab</button>
                        </div>
                    </div>
                    
                    <div className="table-responsive">
                        <table className="table premium-table align-middle">
                            <thead className="small text-muted text-uppercase fw-bold">
                                <tr>
                                    <th className="ps-3">Subject Name</th>
                                    <th>M1</th>
                                    <th>M2</th>
                                    <th>Asgn</th>
                                    <th>Pred.</th>
                                    <th className="pe-3 text-end">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { name: 'Data Structures', m1: 9, m2: 8, as: 9, pr: 85, color: '#4f46e5' },
                                    { name: 'Operating Systems', m1: 7, m2: 8, as: 8, pr: 78, color: '#10b981' },
                                    { name: 'Machine Learning', m1: 4, m2: 5, as: 5, pr: 62, color: '#f59e0b' },
                                    { name: 'Database Management', m1: 8, m2: 9, as: 9, pr: 88, color: '#0ea5e9' },
                                    { name: 'Computer Networks', m1: 6, m2: 7, as: 7, pr: 72, color: '#8b5cf6' },
                                ].map((sub, i) => (
                                    <tr key={i} className="cursor-pointer">
                                        <td className="ps-3">
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="rounded-2 p-2" style={{backgroundColor: `${sub.color}15`, color: sub.color}}>
                                                    <BookOpen size={18}/>
                                                </div>
                                                <span className="fw-bold text-dark">{sub.name}</span>
                                            </div>
                                        </td>
                                        <td>{sub.m1}</td>
                                        <td>{sub.m2}</td>
                                        <td>{sub.as}</td>
                                        <td>
                                            <div className="fw-bold">{sub.pr}%</div>
                                            <div className="progress mt-1" style={{height: 4}}>
                                                <div className="progress-bar rounded-pill" style={{width: `${sub.pr}%`, backgroundColor: sub.color}}></div>
                                            </div>
                                        </td>
                                        <td className="pe-3 text-end">
                                            <button className="btn btn-light btn-sm rounded-circle p-2 hover-bg-primary transition-all" onClick={() => navigate('/assignments')}>
                                                <ArrowRight size={16}/>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
              </div>

              {/* Recommendations and Result Sidebar */}
              <div className="col-lg-4">
                <div className="row g-4 h-100">
                    <div className="col-12">
                        <div className="card glass-card p-4 border-0 shadow-sm animate-fade-in">
                            <div className="d-flex align-items-center gap-2 mb-4">
                                <div className={`p-2 rounded-3 ${prediction.predicted_marks >= 40 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                                    <Trophy size={20} />
                                </div>
                                <h5 className="fw-bold mb-0">Predicted Result</h5>
                            </div>
                            <div className="text-center py-3">
                                <div className={`display-1 fw-bold mb-2 ${prediction.predicted_marks >= 40 ? 'text-success' : 'text-danger'}`}>
                                    {prediction.predicted_marks >= 40 ? 'PASS' : 'FAIL'}
                                </div>
                                <div className="text-muted small px-3">
                                    Based on current internal trends, your predicted performance is in the 
                                    <span className={`fw-bold ms-1 ${prediction.predicted_marks >= 40 ? 'text-success' : 'text-danger'}`}>
                                        {prediction.predicted_marks >= 40 ? 'Safe Zone' : 'Critical Zone'}
                                    </span>.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-12">
                        <div className="card glass-card p-4 border-0 h-100 shadow-sm animate-fade-in" style={{animationDelay: '0.1s'}}>
                            <div className="d-flex align-items-center gap-2 mb-4">
                                <div className="p-2 bg-info bg-opacity-10 rounded-3 text-info">
                                    <LifeBuoy size={20} />
                                </div>
                                <h5 className="fw-bold mb-0">Pulse Recommendations</h5>
                            </div>
                            
                            <div className="recommendations-list overflow-auto" style={{maxHeight: '400px'}}>
                                {prediction.weak_subjects.length > 0 ? prediction.weak_subjects.map((ws, index) => (
                                    <div key={index} className="suggestion-item border-start border-4 border-primary p-3 mb-3 bg-white shadow-xs hover-translate cursor-pointer animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <span className="fw-bold text-dark">{ws.subject}</span>
                                            <span className="badge bg-danger-subtle text-danger small">Action Needed</span>
                                        </div>
                                        <p className="text-muted small mb-0">{ws.suggestion}</p>
                                    </div>
                                )) : (
                                    <div className="text-center py-5 text-muted opacity-50">
                                        <TrendingUp size={48} className="mb-2"/>
                                        <p>You're on top of your game!</p>
                                    </div>
                                )}
                            </div>
                            
                            <button className="btn btn-primary w-100 mt-3 py-3 rounded-4 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2" onClick={() => navigate('/assignments')}>
                                View All Resources <ArrowRight size={20}/>
                            </button>
                        </div>
                    </div>
                </div>
              </div>

              {/* Analytics Visualization */}
              <div className="col-md-7">
                <div className="card glass-card p-4 border-0 shadow-sm h-100">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="fw-bold mb-0">Score Trajectory</h5>
                    <div className="badge bg-light text-dark border p-2">Updated 2m ago</div>
                  </div>
                  <div style={{height: '300px'}}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={[
                            { name: 'Mid 1', score: selectedStudent?.midsem1 || 22 },
                            { name: 'Mid 2', score: selectedStudent?.midsem2 || 24 },
                            { name: 'Intern.', score: selectedStudent?.internal || 35 },
                            { name: 'Pred.', score: prediction.predicted_marks/2 || 42 }
                        ]}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                            <YAxis hide />
                            <Tooltip 
                                contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}}
                                cursor={{stroke: '#4f46e5', strokeWidth: 2}}
                            />
                            <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={4} dot={{r: 6, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 8, strokeWidth: 0}} />
                        </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="col-md-5">
                <div className="card glass-card p-4 border-0 shadow-sm h-100">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="fw-bold mb-0">Attendance Velocity</h5>
                    <div className={`p-2 rounded-3 ${prediction.attendance >= 75 ? 'bg-success-subtle' : 'bg-danger-subtle'}`}>
                        {prediction.attendance >= 75 ? <TrendingUp size={18} className="text-success"/> : <AlertTriangle size={18} className="text-danger"/>}
                    </div>
                  </div>
                  
                  <div className="d-flex flex-column align-items-center justify-content-center h-100 py-3">
                    <div className="position-relative d-flex align-items-center justify-content-center mb-4" style={{width: 180, height: 180}}>
                        <svg className="position-absolute w-100 h-100" style={{transform: 'rotate(-90deg)'}}>
                            <circle cx="90" cy="90" r="80" fill="transparent" stroke="#f1f5f9" strokeWidth="12" />
                            <circle cx="90" cy="90" r="80" fill="transparent" stroke={prediction.attendance >= 75 ? '#10b981' : '#ef4444'} strokeWidth="12" strokeDasharray={2 * Math.PI * 80} strokeDashoffset={2 * Math.PI * 80 * (1 - prediction.attendance / 100)} strokeLinecap="round" style={{transition: 'stroke-dashoffset 1s ease-out'}} />
                        </svg>
                        <div className="text-center">
                            <div className="display-4 fw-bold mb-0">{prediction.attendance}%</div>
                            <div className="small text-muted fw-bold">Current</div>
                        </div>
                    </div>
                    <div className="text-center px-2">
                        <p className="small text-muted mb-0">Recommended: <span className="fw-bold text-dark">75%+</span></p>
                        <p className={`small fw-bold ${prediction.attendance >= 75 ? 'text-success' : 'text-danger'}`}>
                            {prediction.attendance >= 75 ? 'Eligible for Finals' : 'At-risk Eligibility'}
                        </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center py-5">
                <div className="p-5 text-center">
                    <RefreshCw size={64} className="text-primary mb-3 spinning-slow" />
                    <h3 className="fw-bold">Calibration in Progress...</h3>
                    <p className="text-muted">Fetching your latest academic metrics</p>
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
