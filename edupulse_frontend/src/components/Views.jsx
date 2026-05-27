import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Calendar, FileText, Bell, BookOpen, Briefcase, Trophy, 
  Search, ArrowRight, UserCheck, Clock, CheckCircle, AlertCircle, 
  TrendingUp, Github, Linkedin, Globe, Phone, MapPin, Hash, 
  ShieldCheck, Mail as MailIcon, User, Layers, RefreshCw, Edit, Save, X
} from 'lucide-react';

const getSubjectsByYear = (year) => {
  const subjects = {
    1: [
      { subject: 'Applied Mathematics I', type: 'Theory' },
      { subject: 'Engineering Physics', type: 'Theory' },
      { subject: 'Programming in C', type: 'Theory' },
      { subject: 'Engineering Graphics', type: 'Theory' },
      { subject: 'Basic Electrical Eng.', type: 'Theory' },
      { subject: 'C Programming Lab', type: 'Practical' },
      { subject: 'Physics Lab', type: 'Practical' }
    ],
    2: [
      { subject: 'Data Structures', type: 'Theory' },
      { subject: 'Discrete Mathematics', type: 'Theory' },
      { subject: 'Digital Logic Design', type: 'Theory' },
      { subject: 'Computer Organization', type: 'Theory' },
      { subject: 'OOPS with Java', type: 'Theory' },
      { subject: 'Data Structures Lab', type: 'Practical' },
      { subject: 'Java Lab', type: 'Practical' }
    ],
    3: [
      { subject: 'Operating Systems', type: 'Theory' },
      { subject: 'Machine Learning', type: 'Theory' },
      { subject: 'Database Management', type: 'Theory' },
      { subject: 'Computer Networks', type: 'Theory' },
      { subject: 'Software Engineering', type: 'Theory' },
      { subject: 'DBMS Lab', type: 'Practical' },
      { subject: 'Machine Learning Lab', type: 'Practical' },
      { subject: 'OS Lab', type: 'Practical' }
    ],
    4: [
      { subject: 'Artificial Intelligence', type: 'Theory' },
      { subject: 'Cloud Computing', type: 'Theory' },
      { subject: 'Cyber Security', type: 'Theory' },
      { subject: 'Deep Learning', type: 'Theory' },
      { subject: 'Project Management', type: 'Theory' },
      { subject: 'Final Year Project', type: 'Practical' },
      { subject: 'Cloud Lab', type: 'Practical' }
    ]
  };
  return subjects[year] || subjects[3];
};

export const AttendanceView = ({ student }) => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const currentSubjects = getSubjectsByYear(student?.year || 1);
  
  const subjectAttendance = currentSubjects.map(sub => ({
    ...sub,
    percentage: Math.floor(Math.random() * (95 - 55 + 1)) + 55,
    total: 50,
    attended: 0
  })).map(item => ({
    ...item,
    attended: Math.floor((item.percentage / 100) * item.total)
  }));

  const calculateNeeded = (attended, total) => {
    const target = 0.75;
    if (attended / total >= target) return 0;
    return Math.ceil((target * total - attended) / (1 - target));
  };

  const calculateCanMiss = (attended, total) => {
    const target = 0.75;
    if (attended / total <= target) return 0;
    return Math.floor(attended / target - total);
  };

  const getStatusColor = (percent) => {
    if (percent >= 75) return 'bg-success';
    if (percent >= 60) return 'bg-warning';
    return 'bg-danger';
  };

  const renderSection = (title, type) => {
    const list = subjectAttendance.filter(item => {
      if (item.type !== type) return false;
      const matchesSearch = item.subject.toLowerCase().includes(search.toLowerCase());
      if (filter === 'Safe') return matchesSearch && item.percentage >= 75;
      if (filter === 'Warning') return matchesSearch && item.percentage >= 60 && item.percentage < 75;
      if (filter === 'Critical') return matchesSearch && item.percentage < 60;
      return matchesSearch;
    });

    if (list.length === 0) return null;

    return (
      <div className="mb-5">
        <h4 className="fw-bold mb-4 d-flex align-items-center gap-2">
            <BookOpen size={24} className={type === 'Theory' ? 'text-primary' : 'text-info'}/> 
            {title}
        </h4>
        <div className="row g-4">
          {list.map((item, index) => {
            const needed = calculateNeeded(item.attended, item.total);
            const canMiss = calculateCanMiss(item.attended, item.total);
            const statusColor = getStatusColor(item.percentage);
            
            return (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className={`card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-translate transition-all`}>
                  <div className={`${statusColor} p-3 text-white d-flex justify-content-between align-items-center`}>
                     <span className="fw-bold small text-uppercase tracking-wider">{item.subject}</span>
                     {item.percentage < 75 ? <AlertCircle size={20}/> : <CheckCircle size={20}/>}
                  </div>
                  <div className="card-body p-4 bg-white">
                    <div className="d-flex justify-content-between align-items-end mb-3">
                      <div>
                          <h1 className="display-5 fw-bold mb-0 text-dark">{item.percentage}%</h1>
                          <span className="text-muted small">from {item.total} classes</span>
                      </div>
                      <span className={`badge rounded-pill px-3 py-2 fw-bold ${
                        item.percentage >= 75 ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'
                      }`}>
                        {item.percentage >= 75 ? `Can miss ${canMiss}` : `${needed} more classes`}
                      </span>
                    </div>
                    
                    <div className="progress rounded-pill mb-3" style={{height: 10, backgroundColor: '#f1f5f9'}}>
                      <div 
                        className={`progress-bar rounded-pill ${statusColor}`} 
                        style={{width: `${item.percentage}%`}}
                      ></div>
                    </div>

                    {item.percentage < 75 ? (
                        <div className={`p-3 rounded-3 border-start border-4 ${item.percentage < 60 ? 'bg-danger bg-opacity-10 border-danger' : 'bg-light border-warning'}`}>
                            <p className={`small mb-0 fw-bold ${item.percentage < 60 ? 'text-danger' : 'text-dark'}`}>
                                {item.percentage < 60 ? (
                                    <><AlertCircle size={16} className="me-1"/> Ineligible: You cannot appear for End sem Exam.</>
                                ) : (
                                    `Action Needed: Attend next ${needed} classes consecutively to reach 75%.`
                                )}
                            </p>
                        </div>
                    ) : (
                        <div className="bg-light p-3 rounded-3 border-start border-4 border-success">
                            <p className="small mb-0 text-success fw-bold">
                                Safe Zone: You can afford to miss <strong>{canMiss}</strong> more classes.
                            </p>
                        </div>
                     )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="container-fluid py-4 min-vh-100 bg-light p-5">
      <div className="row g-4 mt-5">
        <div className="col-12 mb-2 d-flex justify-content-between align-items-end flex-wrap gap-4">
          <div>
            <h2 className="fw-bold d-flex align-items-center gap-3 mb-1">
                <Calendar className="text-primary" size={32} /> Subject-wise Attendance
            </h2>
            <p className="text-secondary mb-0">Track your eligibility and recovery progress.</p>
          </div>
          <div className="d-flex gap-3 align-items-center bg-white p-2 rounded-4 shadow-sm">
             <div className="btn-group p-1 bg-light rounded-pill">
                {['All', 'Safe', 'Warning', 'Critical'].map(btn => (
                    <button 
                        key={btn}
                        onClick={() => setFilter(btn)}
                        className={`btn btn-sm rounded-pill px-3 border-0 ${filter === btn ? 'bg-white shadow-sm fw-bold text-primary' : 'text-secondary'}`}
                    >
                        {btn}
                    </button>
                ))}
             </div>
             <div className="vr mx-2"></div>
             <div className="input-group input-group-sm" style={{width: 200}}>
                <span className="input-group-text bg-transparent border-0"><Search size={16}/></span>
                <input 
                    type="text" 
                    className="form-control border-0 bg-transparent font-semibold" 
                    placeholder="Search subject..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
             </div>
          </div>
        </div>

        {renderSection('Theory Sessions', 'Theory')}
        {renderSection('Practical Sessions', 'Practical')}
      </div>
    </div>
  );
};

export const TimeTableView = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const schedule = {
    'Monday': [
      { time: '09:00 - 10:00', subject: 'Data Structures', teacher: 'Dr. Sharma', room: 'L-101', status: 'Active' },
      { time: '10:00 - 11:00', subject: 'Machine Learning', teacher: 'Prof. Gupta', room: 'Lab-2', status: 'Teacher Absent' },
      { time: '11:15 - 12:15', subject: 'OS', teacher: 'Dr. Verma', room: 'L-105', status: 'Active' },
    ],
    'Tuesday': [
      { time: '09:00 - 10:00', subject: 'Networking', teacher: 'Mr. Roy', room: 'L-201', status: 'Active' },
      { time: '10:00 - 11:00', subject: 'DBMS', teacher: 'Ms. Iyer', room: 'Lab-4', status: 'Active' },
    ],
    // ... Simplified for demo
  };

  return (
    <div className="container-fluid py-4 min-vh-100 bg-light p-5">
      <div className="row g-4 mt-5">
        <div className="col-12 mb-2">
          <h2 className="fw-bold d-flex align-items-center gap-3">
            <Clock className="text-primary" size={32} /> Weekly Time Table
          </h2>
          <p className="text-secondary">Current Week: Oct 19 - Oct 23, 2026</p>
        </div>

        {days.map(day => (
          <div className="col-12 mb-4" key={day}>
            <h5 className="fw-bold text-primary border-start border-4 border-primary ps-3 mb-3">{day}</h5>
            <div className="row g-3">
              {(schedule[day] || []).map((slot, idx) => (
                <div className="col-md-4" key={idx}>
                  <div className={`card border-0 shadow-sm rounded-4 overflow-hidden h-100 ${slot.status === 'Teacher Absent' ? 'bg-danger bg-opacity-10' : 'bg-white'}`}>
                    <div className="p-4">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <span className="text-muted small fw-bold"><Clock size={14} className="me-1"/> {slot.time}</span>
                        {slot.status === 'Teacher Absent' && (
                          <span className="badge bg-danger rounded-pill px-3">Teacher Absent</span>
                        )}
                      </div>
                      <h5 className="fw-bold mb-1">{slot.subject}</h5>
                      <p className="text-secondary small mb-3">{slot.teacher} • {slot.room}</p>
                      
                      {slot.status === 'Teacher Absent' ? (
                        <div className="alert alert-danger p-2 mb-0 border-0 small">
                           <AlertCircle size={14} className="me-1"/> Class Cancelled / Substitute Pending
                        </div>
                      ) : (
                        <div className="text-success small fw-bold d-flex align-items-center gap-1">
                           <CheckCircle size={14}/> Lecture Active
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {(!schedule[day] || schedule[day].length === 0) && (
                <div className="col-12">
                   <div className="card border-0 p-4 text-center bg-white text-muted rounded-4">
                      No classes scheduled / Library Self Study
                   </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const NoticesView = () => (
  <div className="container-fluid py-4 min-vh-100 bg-light p-5">
    <div className="row g-4 mt-5">
      <div className="col-12">
        <h2 className="fw-bold mb-4 d-flex align-items-center gap-3">
          <Bell className="text-primary" size={32} /> University Notices
        </h2>
      </div>
      {[
        { title: 'End-Term Examination Schedule', date: 'Oct 20, 2026', type: 'Urgent' },
        { title: 'Workshop on Cloud Computing', date: 'Oct 18, 2026', type: 'Event' },
        { title: 'Library Renovation Update', date: 'Oct 15, 2026', type: 'General' },
      ].map((notice, i) => (
        <div className="col-12" key={i}>
          <div className="card p-4 border-0 shadow-sm rounded-4 hover-translate cursor-pointer">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className={`badge mb-2 px-3 py-1 rounded-pill ${notice.type === 'Urgent' ? 'bg-danger-subtle text-danger' : 'bg-primary-subtle text-primary'}`}>
                  {notice.type}
                </span>
                <h5 className="fw-bold text-dark">{notice.title}</h5>
                <small className="text-muted">{notice.date}</small>
              </div>
              <ArrowRight className="text-muted" size={20} />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const PlacementView = () => (
  <div className="container-fluid py-4 min-vh-100 bg-light p-5">
    <div className="row g-4 mt-5">
      <div className="col-12">
        <h2 className="fw-bold mb-4 d-flex align-items-center gap-3">
          <Briefcase className="text-primary" size={32} /> Career & Placements
        </h2>
      </div>
      <div className="col-md-6">
        <div className="card p-5 border-0 shadow-sm rounded-5 text-center bg-white">
          <h4 className="fw-bold mb-4">Resume Optimizer</h4>
          <p className="text-muted">Upload your resume to get AI-driven feedback for your desired roles.</p>
          <div className="upload-area p-5 border border-2 border-dashed rounded-4 bg-light cursor-pointer">
            Click or drag your PDF here
          </div>
        </div>
      </div>
      <div className="col-md-6">
          <div className="card p-5 border-0 shadow-sm rounded-5 bg-white h-100">
            <h4 className="fw-bold mb-4">Active Recruitments</h4>
            <div className="list-group list-group-flush gap-3">
                {['Google (SWE Intern)', 'Amazon (AWS Dev)', 'Microsoft (Data Analyst)'].map((job) => (
                    <div key={job} className="list-group-item border-0 p-3 bg-light rounded-4 d-flex justify-content-between align-items-center">
                        <span className="fw-semibold text-dark">{job}</span>
                        <button className="btn btn-primary btn-sm rounded-pill px-3">Apply Now</button>
                    </div>
                ))}
            </div>
          </div>
      </div>
    </div>
  </div>
);

export const EventsView = () => (
  <div className="container-fluid py-4 min-vh-100 bg-light p-5">
    <div className="row g-4 mt-5">
      <div className="col-12">
        <h2 className="fw-bold mb-4 d-flex align-items-center gap-3">
          <Trophy className="text-primary" size={32} /> Events & News
        </h2>
      </div>
      <div className="col-md-12">
          <div className="card p-4 border-0 shadow-sm rounded-4 bg-white" style={{minHeight: '300px'}}>
              <h5 className="text-muted text-center pt-5">Event Calendar coming soon...</h5>
          </div>
      </div>
    </div>
  </div>
);

// New AcademicView for Academic Records
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export const AcademicView = ({ student }) => {
    const semesterData = [
        { sem: 'Sem 1', gpa: 8.5 },
        { sem: 'Sem 2', gpa: 8.2 },
        { sem: 'Sem 3', gpa: 8.8 },
        { sem: 'Sem 4', gpa: 8.6 },
        { sem: 'Sem 5', gpa: student?.cgpa || 8.2 },
    ];

    const achievements = [
        { title: 'Dean\'s List', date: 'Fall 2025', issuer: 'University Board', icon: <Trophy size={18}/>, color: 'text-warning' },
        { title: 'AI Hackathon Finalist', date: 'Summer 2025', issuer: 'Google Developer Student Clubs', icon: <TrendingUp size={18}/>, color: 'text-primary' },
        { title: 'Certifed Data Analyst', date: 'Spring 2025', issuer: 'IBM Professional Certifications', icon: <CheckCircle size={18}/>, color: 'text-success' },
    ];

    return (
        <div className="container-fluid py-4 min-vh-100 bg-light p-5">
            <div className="row g-4 mt-5">
                <div className="col-12 mb-3">
                    <h2 className="fw-bold d-flex align-items-center gap-3 mb-1">
                        <BookOpen className="text-primary" size={32} /> Academic Records
                    </h2>
                    <p className="text-secondary">Official academic transcript and progress tracking.</p>
                </div>

                {/* Performance Trend Chart */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm rounded-5 p-4 bg-white h-100 animate-fade-in">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 className="fw-bold mb-0">Grade Point Average Trend</h5>
                            <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">Lifetime CGPA: {student?.cgpa || '8.2'}</span>
                        </div>
                        <div style={{ height: 320 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={semesterData}>
                                    <defs>
                                        <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="sem" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                                    <YAxis hide domain={[0, 10]} />
                                    <Tooltip 
                                        contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                                    />
                                    <Area type="monotone" dataKey="gpa" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorGpa)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Credit Progress */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm rounded-5 p-4 bg-white h-100 animate-fade-in" style={{animationDelay: '0.1s'}}>
                        <h5 className="fw-bold mb-4">Degree Completion</h5>
                        <div className="text-center py-4">
                            <div className="position-relative d-inline-flex align-items-center justify-content-center mb-4">
                                <svg width="180" height="180">
                                    <circle cx="90" cy="90" r="80" fill="transparent" stroke="#f1f5f9" strokeWidth="15" />
                                    <circle cx="90" cy="90" r="80" fill="transparent" stroke="#4f46e5" strokeWidth="15" strokeDasharray="502.6" strokeDashoffset="180" strokeLinecap="round" />
                                </svg>
                                <div className="position-absolute">
                                    <div className="h1 fw-bold mb-0">65%</div>
                                    <div className="small text-muted">Credits</div>
                                </div>
                            </div>
                            <div className="row text-start mt-2">
                                <div className="col-6 mb-3">
                                    <div className="small text-muted mb-1">Completed</div>
                                    <h5 className="fw-bold mb-0">124</h5>
                                </div>
                                <div className="col-6 mb-3">
                                    <div className="small text-muted mb-1">Required</div>
                                    <h5 className="fw-bold mb-0">190</h5>
                                </div>
                                <div className="col-12 mt-2">
                                    <div className="alert alert-info py-2 px-3 mb-0 rounded-4 border-0 small d-flex align-items-center gap-2">
                                        <TrendingUp size={16}/> On track to graduate in 2027
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Achievements & Certificates */}
                <div className="col-lg-5">
                    <div className="card border-0 shadow-sm rounded-5 p-4 bg-white animate-fade-in" style={{animationDelay: '0.2s'}}>
                        <h5 className="fw-bold mb-4">Achievements & Awards</h5>
                        <div className="list-group list-group-flush gap-3">
                            {achievements.map((item, i) => (
                                <div key={i} className="list-group-item border-0 p-3 bg-light rounded-4 d-flex justify-content-between align-items-center hover-translate cursor-pointer transition-all">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className={`rounded-circle p-2 bg-white shadow-xs ${item.color}`}>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div className="fw-bold text-dark small">{item.title}</div>
                                            <div className="text-muted" style={{fontSize: '0.75rem'}}>{item.issuer}</div>
                                        </div>
                                    </div>
                                    <span className="text-muted smaller">{item.date}</span>
                                </div>
                            ))}
                        </div>
                        <button className="btn btn-outline-primary w-100 mt-4 py-2 rounded-pill fw-bold small">Add Achievement</button>
                    </div>
                </div>

                {/* Exam History / Backlogs */}
                <div className="col-lg-7">
                    <div className="card border-0 shadow-sm rounded-5 p-4 bg-white animate-fade-in h-100" style={{animationDelay: '0.3s'}}>
                        <h5 className="fw-bold mb-4">Cumulative Exam History</h5>
                        <div className="table-responsive">
                            <table className="table">
                                <thead className="small text-muted text-uppercase tracking-wider">
                                    <tr>
                                        <th className="ps-0 border-0">Semester</th>
                                        <th className="border-0">GPA</th>
                                        <th className="border-0 text-center">Backlogs</th>
                                        <th className="border-0 text-end">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { sem: 'Semester 1', gpa: 8.5, b: 0, s: 'Completed' },
                                        { sem: 'Semester 2', gpa: 8.2, b: 0, s: 'Completed' },
                                        { sem: 'Semester 3', gpa: 8.8, b: 0, s: 'Completed' },
                                        { sem: 'Semester 4', gpa: 8.6, b: 0, s: 'Completed' },
                                    ].map((row, i) => (
                                        <tr key={i} className="align-middle border-0">
                                            <td className="ps-0 py-3 fw-bold text-dark">{row.sem}</td>
                                            <td className="py-3">{row.gpa}</td>
                                            <td className="py-3 text-center">{row.b}</td>
                                            <td className="pe-0 py-3 text-end"><span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">{row.s}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// New MarksView for Detailed Score Analysis
import { PieChart, Pie, Cell } from 'recharts';

export const MarksView = ({ student }) => {
    const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
    
    // Mock data for mark distribution across subjects
    const marksData = [
        { name: 'Theory', value: 65 },
        { name: 'Practicals', value: 25 },
        { name: 'Assignments', value: 10 },
    ];

    const currentSubjects = getSubjectsByYear(student?.year || 1).filter(s => s.type === 'Theory').slice(0, 4);

    return (
        <div className="container-fluid py-4 min-vh-100 bg-light p-5">
            <div className="row g-4 mt-5">
                <div className="col-12 mb-3">
                    <h2 className="fw-bold d-flex align-items-center gap-3 mb-1">
                        <FileText className="text-primary" size={32} /> Marks Breakdown
                    </h2>
                    <p className="text-secondary">Comprehensive analysis of internal and external scores.</p>
                </div>

                <div className="col-lg-8">
                    <div className="card shadow-sm border-0 rounded-5 bg-white p-4">
                        <h5 className="fw-bold mb-4">Subject-wise Score Analysis</h5>
                        <div className="table-responsive">
                            <table className="table premium-table">
                                <thead className="small text-muted text-uppercase fw-bold">
                                    <tr>
                                        <th className="ps-0 border-0">Subject</th>
                                        <th className="border-0">Mid 1 (10)</th>
                                        <th className="border-0">Mid 2 (10)</th>
                                        <th className="border-0">Assgn (10)</th>
                                        <th className="border-0">Final (60)</th>
                                        <th className="border-0 text-end">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentSubjects.map((sub, i) => {
                                        const m1 = Math.floor(Math.random() * 6) + 4;
                                        const m2 = Math.floor(Math.random() * 6) + 4;
                                        const as = Math.floor(Math.random() * 6) + 4;
                                        const fi = Math.floor(Math.random() * 30) + 30;
                                        return (
                                           <tr key={i} className="align-middle">
                                               <td className="ps-0 py-3 fw-bold text-dark">{sub.subject}</td>
                                               <td className="py-3">{m1}</td>
                                               <td className="py-3">{m2}</td>
                                               <td className="py-3">{as}</td>
                                               <td className="py-3 text-primary fw-bold">{fi}</td>
                                               <td className="pe-0 py-3 text-end fw-bold">{m1 + m2 + as + fi}</td>
                                           </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 rounded-5 bg-white p-4 h-100">
                        <h5 className="fw-bold mb-4 text-center">Weightage Distribution</h5>
                        <div style={{ height: 250 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={marksData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                        {marksData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-2">
                            {marksData.map((entry, i) => (
                                <div key={i} className="d-flex justify-content-between align-items-center mb-2">
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="rounded-circle" style={{ width: 10, height: 10, backgroundColor: COLORS[i % COLORS.length] }}></div>
                                        <span className="small text-muted">{entry.name}</span>
                                    </div>
                                    <span className="small fw-bold">{entry.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// New ProfileView for User Management

export const ProfileView = ({ student, onUpdate }) => {
    const skills = ['Python', 'React.js', 'Machine Learning', 'SQL', 'Data Visualization', 'UI/UX Design'];
    
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        phone_number: student?.phone_number || '',
        permanent_address: student?.permanent_address || '',
        temporary_address: student?.temporary_address || '',
        parent_name: student?.parent_name || '',
        parent_phone: student?.parent_phone || ''
    });

    const handleSave = async () => {
        try {
            const response = await axios.patch(`${import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'}/api/students/${student.id}/`, formData);
            if (onUpdate) onUpdate(response.data);
            setIsEditing(false);
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Failed to update profile. Please try again.");
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="container-fluid py-4 min-vh-100 bg-light p-5">
            <div className="row g-4 mt-5 justify-content-center">
                <div className="col-lg-10">
                    <div className="card shadow-sm border-0 rounded-5 bg-white overflow-hidden">
                        {/* Profile Banner */}
                        <div className="bg-primary bg-gradient p-5 text-white position-relative" style={{ minHeight: '220px' }}>
                            <div className="position-absolute bottom-0 start-0 w-100 px-5 mb-n5">
                                <div className="d-flex align-items-end gap-4">
                                    <div className="bg-white p-1 rounded-circle shadow-lg mb-n4" style={{ width: 140, height: 140 }}>
                                        <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center w-100 h-100" style={{ fontSize: '3.5rem' }}>
                                            <User size={70} />
                                        </div>
                                    </div>
                                    <div className="pb-4">
                                        <h1 className="fw-bold mb-1 text-white text-shadow">{student?.name}</h1>
                                        <p className="text-white opacity-75 mb-0 d-flex align-items-center gap-2">
                                            <MailIcon size={16}/> {student?.email} • <MapPin size={16}/> {student?.permanent_address || 'Permanent Address Not Set'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="card-body p-5 pt-5 mt-4">
                            <div className="row g-5">
                                {/* Left Column: Info & Skills */}
                                <div className="col-lg-7">
                                    <div className="mb-5">
                                        <h5 className="fw-bold mb-4 d-flex align-items-center gap-2 text-primary">
                                            <ShieldCheck size={20}/> Academic Credentials
                                        </h5>
                                        <div className="row g-4">
                                            {[
                                                { label: 'Enrollment No', val: student?.enrollment_no || '2021CSE042', icon: <Hash size={16}/> },
                                                { label: 'Current Semester', val: `Semester ${5}`, icon: <Calendar size={16}/> },
                                                { label: 'University Section', val: `Sect. ${student?.section || 'A'}`, icon: <Layers size={16}/> },
                                                { label: 'Batch Year', val: student?.year || '2021 - 2025', icon: <Clock size={16}/> },
                                            ].map((cred, i) => (
                                                <div key={i} className="col-md-6">
                                                    <div className="p-3 bg-light rounded-4">
                                                        <small className="text-muted text-uppercase smaller tracking-wider d-block mb-1">{cred.label}</small>
                                                        <div className="fw-bold d-flex align-items-center gap-2 text-dark">
                                                            {cred.icon} {cred.val}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mb-5">
                                        <h5 className="fw-bold mb-4">Top Technical Skills</h5>
                                        <div className="d-flex flex-wrap gap-2">
                                            {skills.map(skill => (
                                                <span key={skill} className="badge bg-white text-primary border border-primary border-opacity-25 px-3 py-2 rounded-pill font-medium">
                                                    {skill}
                                                </span>
                                            ))}
                                            <button className="badge bg-light text-muted border border-dashed px-3 py-2 rounded-pill fw-bold">+ Add Skills</button>
                                        </div>
                                    </div>

                                    <div>
                                        <h5 className="fw-bold mb-4">Professional Presence</h5>
                                        <div className="row g-3">
                                            {[
                                                { name: 'LinkedIn', icon: <Linkedin size={18}/>, url: 'linkedin.com/in/student' },
                                                { name: 'GitHub', icon: <Github size={18}/>, url: 'github.com/student' },
                                                { name: 'Portfolio', icon: <Globe size={18}/>, url: 'student-dev.io' },
                                            ].map((social, i) => (
                                                <div key={i} className="col-md-4">
                                                    <div className="p-3 border rounded-4 text-center hover-bg-light cursor-pointer transition-all">
                                                        <div className="text-primary mb-2 line-height-1">{social.icon}</div>
                                                        <div className="fw-bold small">{social.name}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column: ID Card & Contact */}
                                <div className="col-lg-5">
                                    {/* Virtual Student ID card */}
                                    <div className="mb-5">
                                        <h5 className="fw-bold mb-4">Digital Identity Card</h5>
                                        <div className="id-card-preview p-4 rounded-5 text-white shadow-lg overflow-hidden position-relative" style={{ 
                                            background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
                                            minHeight: '240px'
                                        }}>
                                            <div className="position-absolute top-0 end-0 p-4">
                                               <img src="https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=EduPulseSID402" alt="QR" className="rounded-2" style={{ width: 50, filter: 'invert(1) grayscale(100%) brightness(2)'}}/>
                                            </div>
                                            <div className="d-flex align-items-center gap-3 mb-4">
                                                <div className="bg-white p-0.5 rounded-circle" style={{width: 50, height: 50}}>
                                                    <div className="bg-primary bg-opacity-20 text-white rounded-circle d-flex align-items-center justify-content-center w-100 h-100">
                                                        <User size={24}/>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="fw-bold small">EDUPULSE AI</div>
                                                    <div className="smaller opacity-50">STUDENT IDENTIFICATION</div>
                                                </div>
                                            </div>
                                            <div className="mt-4">
                                                <h4 className="fw-bold mb-1">{student?.name?.toUpperCase()}</h4>
                                                <div className="small opacity-75 mb-3">{student?.enrollment_no || 'EN2021-04-02'}</div>
                                                <div className="row g-2">
                                                    <div className="col-6">
                                                        <small className="smaller opacity-50 d-block">COURSE</small>
                                                        <div className="small fw-bold">B.TECH CSE</div>
                                                    </div>
                                                    <div className="col-6">
                                                        <small className="smaller opacity-50 d-block">ID STATUS</small>
                                                        <div className="small fw-bold text-success">● ACTIVE</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h5 className="fw-bold mb-4">Contact Details</h5>
                                        <div className="list-group list-group-flush gap-3">
                                            <div className="list-group-item bg-light rounded-4 border-0 p-3 d-flex align-items-center gap-3">
                                                <div className="p-2 bg-white rounded-circle text-primary shadow-xs"><Phone size={18}/></div>
                                                <div className="flex-grow-1">
                                                    <small className="text-muted d-block">Phone Number</small>
                                                    {isEditing ? (
                                                        <input type="text" name="phone_number" className="form-control form-control-sm border-0 bg-white" value={formData.phone_number} onChange={handleChange} />
                                                    ) : (
                                                        <div className="fw-bold text-dark">{student?.phone_number || 'Not provided'}</div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="list-group-item bg-light rounded-4 border-0 p-3 d-flex align-items-center gap-3">
                                                <div className="p-2 bg-white rounded-circle text-primary shadow-xs"><MailIcon size={18}/></div>
                                                <div>
                                                    <small className="text-muted d-block">Alternative Email</small>
                                                    <div className="fw-bold text-dark">student.personal@cloud.com</div>
                                                </div>
                                            </div>
                                            <div className="list-group-item bg-light rounded-4 border-0 p-3 d-flex align-items-center gap-3">
                                                <div className="p-2 bg-white rounded-circle text-primary shadow-xs"><User size={18}/></div>
                                                <div className="flex-grow-1">
                                                    <small className="text-muted d-block">Parent/Guardian</small>
                                                    {isEditing ? (
                                                        <input type="text" name="parent_name" className="form-control form-control-sm border-0 bg-white" value={formData.parent_name} onChange={handleChange} />
                                                    ) : (
                                                        <div className="fw-bold text-dark">{student?.parent_name || 'Not provided'}</div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="list-group-item bg-light rounded-4 border-0 p-3 d-flex align-items-center gap-3">
                                                <div className="p-2 bg-white rounded-circle text-primary shadow-xs"><Phone size={18}/></div>
                                                <div className="flex-grow-1">
                                                    <small className="text-muted d-block">Parent Contact</small>
                                                    {isEditing ? (
                                                        <input type="text" name="parent_phone" className="form-control form-control-sm border-0 bg-white" value={formData.parent_phone} onChange={handleChange} />
                                                    ) : (
                                                        <div className="fw-bold text-dark">{student?.parent_phone || 'Not provided'}</div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="list-group-item bg-light rounded-4 border-0 p-3 d-flex align-items-center gap-3">
                                                <div className="p-2 bg-white rounded-circle text-primary shadow-xs"><MapPin size={18}/></div>
                                                <div className="flex-grow-1">
                                                    <small className="text-muted d-block">Permanent Address</small>
                                                    {isEditing ? (
                                                        <textarea name="permanent_address" className="form-control form-control-sm border-0 bg-white" value={formData.permanent_address} onChange={handleChange} rows="2" />
                                                    ) : (
                                                        <div className="fw-bold text-dark">{student?.permanent_address || 'Not provided'}</div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="list-group-item bg-light rounded-4 border-0 p-3 d-flex align-items-center gap-3">
                                                <div className="p-2 bg-white rounded-circle text-primary shadow-xs"><MapPin size={18}/></div>
                                                <div className="flex-grow-1">
                                                    <small className="text-muted d-block">Temporary Address</small>
                                                    {isEditing ? (
                                                        <textarea name="temporary_address" className="form-control form-control-sm border-0 bg-white" value={formData.temporary_address} onChange={handleChange} rows="2" />
                                                    ) : (
                                                        <div className="fw-bold text-dark">{student?.temporary_address || 'Not provided'}</div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        {isEditing ? (
                                            <div className="d-flex gap-2 mt-5">
                                                <button onClick={handleSave} className="btn btn-success flex-grow-1 py-3 rounded-4 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2">
                                                    <Save size={18}/> Save Changes
                                                </button>
                                                <button onClick={() => setIsEditing(false)} className="btn btn-light px-4 py-3 rounded-4 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2">
                                                    <X size={18}/> Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <button onClick={() => setIsEditing(true)} className="btn btn-primary w-100 mt-5 py-3 rounded-4 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2">
                                                <Edit size={18}/> Edit Contact Details
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
