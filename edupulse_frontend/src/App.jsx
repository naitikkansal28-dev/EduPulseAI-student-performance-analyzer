import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Dashboard from './Dashboard';
import ClassOverview from './components/ClassOverview';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import { AttendanceView, NoticesView, PlacementView, EventsView, TimeTableView, AcademicView, MarksView, ProfileView } from './components/Views';
import AssignmentsView from './components/AssignmentsView';
import WeakTopicsView from './components/WeakTopicsView';
import PerformanceDashboard from './components/PerformanceDashboard';
import ChatAssistant from './components/ChatAssistant';

const AppContent = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [student, setStudent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuth');
    const storedStudent = localStorage.getItem('student');
    if (authStatus === 'true' && storedStudent) {
      setIsAuthenticated(true);
      setStudent(JSON.parse(storedStudent));
    }
  }, []);

  const handleLogin = (studentData) => {
    setIsAuthenticated(true);
    setStudent(studentData);
    localStorage.setItem('isAuth', 'true');
    localStorage.setItem('student', JSON.stringify(studentData));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setStudent(null);
    localStorage.removeItem('isAuth');
    localStorage.removeItem('student');
    navigate('/login');
  };

  return (
    <div className="app-container d-flex bg-light min-vh-100">
      {isAuthenticated && (
        <Sidebar student={student} onLogout={handleLogout} />
      )}

      <div className={`flex-grow-1 ${isAuthenticated ? 'sidebar-margin-left' : ''}`} style={{ transition: 'margin 0.3s ease-in-out' }}>
        <Routes>
          <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <LoginPage onLogin={handleLogin} />} />
          <Route 
            path="/" 
            element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/attendance" 
            element={isAuthenticated ? <AttendanceView student={student} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/marks" 
            element={isAuthenticated ? <MarksView student={student} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/performance-dashboard" 
            element={isAuthenticated ? <PerformanceDashboard student={student} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/weak-topics" 
            element={isAuthenticated ? <WeakTopicsView student={student} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/chat" 
            element={isAuthenticated ? <ChatAssistant student={student} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/profile" 
            element={isAuthenticated ? <ProfileView student={student} onUpdate={handleLogin} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/assignments" 
            element={isAuthenticated ? <AssignmentsView student={student} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/timetable" 
            element={isAuthenticated ? <TimeTableView /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/notices" 
            element={isAuthenticated ? <NoticesView /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/academic" 
            element={isAuthenticated ? <AcademicView student={student} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/placement" 
            element={isAuthenticated ? <PlacementView /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/events" 
            element={isAuthenticated ? <EventsView /> : <Navigate to="/login" />} 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
