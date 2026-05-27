import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  Bell, 
  BookOpen, 
  Briefcase, 
  Trophy,
  LogOut,
  User,
  Clock,
  LifeBuoy,
  Target,
  TrendingUp,
  MessageCircle
} from 'lucide-react';

const Sidebar = ({ student, onLogout }) => {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20}/>, path: '/' },
    { name: 'Analytics Pulse', icon: <TrendingUp size={20}/>, path: '/performance-dashboard' },
    { name: 'AI Assistant', icon: <MessageCircle size={20}/>, path: '/chat' },
    { name: 'Attendance', icon: <Calendar size={20}/>, path: '/attendance' },
    { name: 'Marks Breakdown', icon: <FileText size={20}/>, path: '/marks' },
    { name: 'Weak Topics', icon: <Target size={20}/>, path: '/weak-topics' },
    { name: 'Assignments', icon: <FileText size={20}/>, path: '/assignments' },
    { name: 'Time Table', icon: <Clock size={20}/>, path: '/timetable' },
    { name: 'Notices', icon: <Bell size={20}/>, path: '/notices' },
    { name: 'Academic Records', icon: <BookOpen size={20}/>, path: '/academic' },
    { name: 'Placement & Resumes', icon: <Briefcase size={20}/>, path: '/placement' },
    { name: 'Events & News', icon: <Trophy size={20}/>, path: '/events' },
    { name: 'My Profile', icon: <User size={20}/>, path: '/profile' },
  ];

  return (
    <div className="sidebar d-flex flex-column bg-white border-end vh-100 position-fixed" style={{ width: '280px', zIndex: 1000 }}>
      <div className="p-4 border-bottom mb-2">
        <h4 className="text-primary fw-bold mb-0">EduPulse AI</h4>
        <small className="text-muted text-uppercase tracking-wider">Student Console</small>
      </div>

      <div className="flex-grow-1 overflow-auto px-3 py-2">
        <div className="nav flex-column gap-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `nav-link d-flex align-items-center gap-3 px-3 py-3 rounded-3 transition-all ${
                  isActive ? 'bg-primary text-white shadow-sm' : 'text-secondary hover-bg-light'
                }`
              }
            >
              {item.icon}
              <span className="fw-semibold">{item.name}</span>
            </NavLink>
          ))}
        </div>

        {/* Support Box */}
        <div className="mt-4 p-4 rounded-4 bg-primary bg-opacity-10 border border-primary border-opacity-10 mx-1 mb-3">
            <div className="d-flex align-items-center gap-2 mb-2 text-primary">
                <div className="bg-primary bg-opacity-20 p-2 rounded-3">
                    <LifeBuoy size={20} className="animate-pulse" />
                </div>
                <span className="fw-bold">Pulse Support</span>
            </div>
            <p className="text-secondary mb-3" style={{ fontSize: '0.8rem', lineHeight: '1.4' }}>
                Need help with your studies? Access AI tutorials and subject support.
            </p>
            <NavLink to="/assignments" className="btn btn-primary w-100 rounded-3 fw-bold py-2 shadow-sm d-flex align-items-center justify-content-center gap-2 no-underline">
                Get Support
            </NavLink>
        </div>
      </div>

      <div className="p-4 border-top mt-auto bg-light bg-opacity-50">
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: 42, height: 42 }}>
            <User size={20} />
          </div>
          <NavLink to="/profile" className="overflow-hidden text-decoration-none text-inherit cursor-pointer hover-opacity-75">
            <div className="fw-bold text-dark text-truncate small">{student?.name}</div>
            <div className="text-muted smaller">Section {student?.section || 'A'}, Year {student?.year || '3'}</div>
          </NavLink>
        </div>
        <button 
          onClick={onLogout}
          className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 rounded-3 py-2 fw-bold"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
