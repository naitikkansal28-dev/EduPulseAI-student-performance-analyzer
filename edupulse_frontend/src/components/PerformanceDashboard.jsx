import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    BarChart, Bar, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { 
    TrendingUp, AlertCircle, CheckCircle, Target, Award, 
    BookOpen, Layers, RefreshCw, ArrowRight, User 
} from 'lucide-react';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#0ea5e9'];

const PerformanceDashboard = ({ student: currentStudent }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!currentStudent?.id) return;
            try {
                setLoading(true);
                const response = await axios.get(`${import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'}/api/dashboard/${currentStudent.id}/`);
                setData(response.data);
                setError(null);
            } catch (err) {
                console.error("Error fetching dashboard data:", err);
                setError("Failed to load performance metrics. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [currentStudent]);

    if (loading) return (
        <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-light">
            <div className="spinner-container mb-3">
                <RefreshCw size={60} className="text-primary animate-spin" />
            </div>
            <h4 className="fw-bold text-dark">Analyzing Student Pulse...</h4>
            <p className="text-muted">Fetching real-time performance analytics</p>
            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .animate-spin { animation: spin 2s linear infinite; }
            `}</style>
        </div>
    );

    if (error) return (
        <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-light p-4">
            <div className="bg-white p-5 rounded-5 shadow-lg text-center max-w-lg">
                <AlertCircle size={60} className="text-danger mb-4" />
                <h3 className="fw-bold mb-3">Oops! Something went wrong</h3>
                <p className="text-muted mb-4">{error}</p>
                <button className="btn btn-primary px-5 py-3 rounded-pill fw-bold" onClick={() => window.location.reload()}>
                    Retry Connection
                </button>
            </div>
        </div>
    );

    const getRiskColor = (level) => {
        switch (level) {
            case 'Low': return 'success';
            case 'Medium': return 'warning';
            case 'High': return 'danger';
            default: return 'primary';
        }
    };

    // Prepare trend data (midsem1, midsem2, predicted)
    const trendData = [
        { name: 'Midsem 1', score: currentStudent?.midsem1 || 0 },
        { name: 'Midsem 2', score: currentStudent?.midsem2 || 0 },
        { name: 'Predicted', score: data?.predicted_marks || 0 }
    ];

    // Prepare topic strength data for Pie chart
    const topicStrengthData = [
        { name: 'Strong (>70%)', value: data?.topics.filter(t => t.percentage > 70).length || 0 },
        { name: 'Average (50-70%)', value: data?.topics.filter(t => t.percentage >= 50 && t.percentage <= 70).length || 0 },
        { name: 'Weak (<50%)', value: data?.topics.filter(t => t.percentage < 50).length || 0 },
    ];

    return (
        <div className="performance-dashboard p-4 min-vh-100 bg-light fade-in">
            {/* Header Section */}
            <div className="row g-4 mb-4">
                <div className="col-12">
                    <div className="card border-0 rounded-5 shadow-lg overflow-hidden glass-header p-5 text-white">
                        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4">
                            <div>
                                <div className="d-flex align-items-center gap-3 mb-2">
                                    <h1 className="display-4 fw-bold mb-0">{data?.name}'s Analytics</h1>
                                    <span className={`badge bg-${getRiskColor(data?.risk_level)} px-4 py-2 rounded-pill shadow-sm border border-white border-opacity-25`}>
                                        {data?.risk_level} Risk
                                    </span>
                                </div>
                                <p className="opacity-75 lead mb-0">Personalized Performance Dashboard • Smart Prediction Engine</p>
                            </div>
                            <div className="bg-white bg-opacity-10 p-4 rounded-4 backdrop-blur border border-white border-opacity-20">
                                <small className="text-uppercase tracking-wider opacity-75 d-block mb-1">Prediction Core</small>
                                <div className="h1 fw-bold mb-0">{data?.predicted_marks}%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="row g-4 mb-4">
                {[
                    { label: 'Predicted Marks', val: `${data?.predicted_marks}%`, icon: <Target className="text-primary"/>, color: 'primary' },
                    { label: 'Attendance Rate', val: `${data?.attendance}%`, icon: <CheckCircle className="text-success"/>, color: 'success' },
                    { label: 'Risk Profile', val: data?.risk_level, icon: <AlertCircle className={`text-${getRiskColor(data?.risk_level)}`}/>, color: getRiskColor(data?.risk_level) },
                    { label: 'Total Subjects', val: data?.subjects.length, icon: <BookOpen className="text-info"/>, color: 'info' }
                ].map((stat, i) => (
                    <div className="col-md-3" key={i}>
                        <div className="card border-0 rounded-4 shadow-sm p-4 h-100 stats-card transition-all">
                            <div className="d-flex align-items-center gap-3">
                                <div className={`p-3 rounded-4 bg-${stat.color} bg-opacity-10`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <small className="text-muted fw-bold text-uppercase smaller">{stat.label}</small>
                                    <h3 className="fw-bold mb-0 text-dark">{stat.val}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="row g-4 mb-4">
                {/* Score Trajectory (Line Chart) */}
                <div className="col-lg-8">
                    <div className="card border-0 rounded-5 shadow-sm p-4 h-100 bg-white">
                        <h5 className="fw-bold mb-4 px-2 d-flex align-items-center gap-2">
                            <TrendingUp className="text-primary" /> Performance Score Trajectory
                        </h5>
                        <div style={{ height: 350 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={trendData}>
                                    <defs>
                                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                                    <YAxis domain={[0, 100]} hide />
                                    <Tooltip 
                                        contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}}
                                    />
                                    <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Topic Distribution (Pie Chart) */}
                <div className="col-lg-4">
                    <div className="card border-0 rounded-5 shadow-sm p-4 h-100 bg-white">
                        <h5 className="fw-bold mb-4 px-2 d-flex align-items-center gap-2">
                             <Layers className="text-primary" /> Mastery Distribution
                        </h5>
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={topicStrengthData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        <Cell fill="#10b981" />
                                        <Cell fill="#f59e0b" />
                                        <Cell fill="#ef4444" />
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36}/>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-2 text-center">
                            <p className="small text-muted mb-0">Based on {data?.topics.length} analyzed topics</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {/* Subject-wise Marks (Bar Chart) */}
                <div className="col-lg-7">
                    <div className="card border-0 rounded-5 shadow-sm p-4 bg-white">
                        <h5 className="fw-bold mb-4 px-2 d-flex align-items-center gap-2">
                            <BookOpen className="text-primary" /> Subject-wise Score Analysis
                        </h5>
                        <div style={{ height: 350 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data?.subjects}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                                    <Tooltip 
                                        cursor={{fill: 'rgba(79, 70, 229, 0.05)'}}
                                        contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                                    />
                                    <Bar dataKey="marks" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Weak Topics Side Panel */}
                <div className="col-lg-5">
                    <div className="card border-0 rounded-5 shadow-sm p-4 bg-white h-100">
                        <div className="d-flex justify-content-between align-items-center mb-4 px-2">
                             <h5 className="fw-bold mb-0 d-flex align-items-center gap-2">
                                <Award className="text-danger" /> Critical Weak Topics
                            </h5>
                            <span className="badge bg-danger bg-opacity-10 text-danger rounded-pill px-3">
                                {data?.topics.filter(t => t.percentage < 50).length} Detected
                            </span>
                        </div>

                        <div className="overflow-auto pe-2" style={{maxHeight: '350px'}}>
                            {data?.topics.filter(t => t.percentage < 50).length > 0 ? (
                                data.topics.filter(t => t.percentage < 50).map((topic, index) => (
                                    <div key={index} className="p-3 mb-3 rounded-4 border-start border-4 border-danger bg-danger bg-opacity-05 hover-translate transition-all">
                                        <div className="d-flex justify-content-between align-items-center mb-1">
                                            <span className="fw-bold text-dark">{topic.topic}</span>
                                            <span className="text-danger fw-bold">{topic.percentage}%</span>
                                        </div>
                                        <div className="progress mb-2" style={{height: '4px'}}>
                                            <div className="progress-bar bg-danger" style={{width: `${topic.percentage}%`}}></div>
                                        </div>
                                        <div className="d-flex align-items-center gap-2 text-muted smaller">
                                            <ArrowRight size={14} className="text-primary"/>
                                            <span>Practice assignments and previous year questions.</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-5">
                                    <CheckCircle size={48} className="text-success opacity-25 mb-3" />
                                    <p className="text-muted fw-medium">No critical weak topics found!</p>
                                </div>
                            )}
                        </div>
                        
                        <button className="btn btn-light w-100 mt-auto py-3 rounded-4 fw-bold text-primary d-flex align-items-center justify-content-center gap-2 border-0">
                            Improvement Strategy <ArrowRight size={18}/>
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                .glass-header {
                    background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
                }
                .stats-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1) !important;
                }
                .hover-translate:hover {
                    transform: translateX(5px);
                }
                .fade-in {
                    animation: fadeIn 0.8s ease-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .smaller { font-size: 0.7rem; }
                .bg-danger-bg-opacity-05 { background-color: rgba(239, 68, 68, 0.05); }
            `}</style>
        </div>
    );
};

export default PerformanceDashboard;
