import React, { useState } from 'react';
import axios from 'axios';
import { LogIn, UserPlus, Mail, Lock, User, RefreshCw, AlertCircle, CheckCircle, MapPin, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Auth.css'; // We'll create this for premium styling

const LoginPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [enrollmentNo, setEnrollmentNo] = useState('');
  const [year, setYear] = useState('');
  const [section, setSection] = useState('');
  const [phone, setPhone] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('');
  const [temporaryAddress, setTemporaryAddress] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');

  const API_BASE = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000') + '/api';
  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (isLogin) {
        const response = await axios.post(`${API_BASE}/students/login/`, {
          email,
          password
        });
        onLogin(response.data);
        navigate('/');
      } else {
        if (!email.endsWith('@college.edu')) {
          setError("Please use your official @college.edu email.");
          setLoading(false);
          return;
        }

        await axios.post(`${API_BASE}/students/register/`, {
          name: fullName,
          email,
          password,
          college: collegeName,
          enrollment_no: enrollmentNo,
          year: parseInt(year),
          section: section,
          phone_number: phone,
          permanent_address: permanentAddress,
          temporary_address: temporaryAddress,
          parent_name: parentName,
          parent_phone: parentPhone
        });
        setSuccess(`Account created successfully for ${collegeName}! You can now login.`);
        setIsLogin(true);
      }
    } catch (err) {
      console.error("Auth error:", err);
      setError(err.response?.data?.error || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper d-flex align-items-center justify-content-center min-vh-100 p-3">
        {/* Animated Background Overlay */}
        <div className="auth-overlay"></div>
        
        <div className="auth-card card border-0 shadow-lg overflow-hidden animate__animated animate__fadeIn">
            <div className="row g-0">
                {/* Left Side: Illustration & Branding */}
                <div className="col-lg-5 d-none d-lg-flex flex-column justify-content-center p-5 text-white auth-info-pane">
                    <div className="position-relative z-1 mb-5 mt-5">
                      <h1 className="display-4 fw-bold mb-3 mt-5">EduPulse AI</h1>
                      <p className="lead opacity-75 mb-5 mt-3">The future of academic monitoring. Track your progress, predict your future, and stay ahead of the curve.</p>
                      <div className="d-flex align-items-center gap-2 mt-5 p-3 rounded-4 bg-white bg-opacity-10 border border-white border-opacity-10">
                        <TrendingUp className="text-info" size={24} />
                        <span className="small">85% Students reported improved grades using Pulse.</span>
                      </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="col-lg-7 p-5 bg-white d-flex flex-column justify-content-center">
                    <div className="text-center mb-4">
                        <div className="auth-icon-badge mx-auto mb-3">
                            {isLogin ? <LogIn size={28} className="text-primary"/> : <UserPlus size={28} className="text-primary"/>}
                        </div>
                        <h3 className="fw-bold text-dark mb-1">{isLogin ? 'Welcome Back' : 'Join EduPulse'}</h3>
                        <p className="text-muted small">{isLogin ? 'Enter your credentials to access your dashboard.' : 'Enter your details to create your student ID.'}</p>
                    </div>

                    {/* Messages */}
                    {error && (
                        <div className="alert alert-danger d-flex align-items-center gap-2 small mb-4 py-3 border-0 rounded-4">
                            <AlertCircle size={18} /> {error}
                        </div>
                    )}
                    {success && (
                        <div className="alert alert-success d-flex align-items-center gap-2 small mb-4 py-3 border-0 rounded-4">
                            <CheckCircle size={18} /> {success}
                        </div>
                    )}

                    <form onSubmit={handleAuth} className="px-md-4">
                        {!isLogin && (
                            <>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Full Name</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-0"><User size={18} className="text-muted"/></span>
                                        <input type="text" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="e.g. Aman Gupta" value={fullName} onChange={e => setFullName(e.target.value)} required />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">College Name</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-0"><User size={18} className="text-muted"/></span>
                                        <input type="text" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="e.g. MIT, Stanford" value={collegeName} onChange={e => setCollegeName(e.target.value)} required />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Enrollment Number</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-0"><Lock size={18} className="text-muted"/></span>
                                        <input type="text" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="e.g. EN123456" value={enrollmentNo} onChange={e => setEnrollmentNo(e.target.value)} required />
                                    </div>
                                </div>
                                <div className="row g-3 mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Year</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><RefreshCw size={18} className="text-muted"/></span>
                                            <input type="number" min="1" max="4" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="e.g. 3" value={year} onChange={e => setYear(e.target.value)} required />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Section</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><User size={18} className="text-muted"/></span>
                                            <input type="text" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="e.g. A" value={section} onChange={e => setSection(e.target.value)} required />
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-3 mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Phone Number</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><RefreshCw size={18} className="text-muted"/></span>
                                            <input type="text" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="+91..." value={phone} onChange={e => setPhone(e.target.value)} required />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Permanent Address</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><MapPin size={18} className="text-muted"/></span>
                                            <input type="text" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="Permanent Home Address" value={permanentAddress} onChange={e => setPermanentAddress(e.target.value)} required />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Temporary Address</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><MapPin size={18} className="text-muted"/></span>
                                            <input type="text" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="Current Residence Address" value={temporaryAddress} onChange={e => setTemporaryAddress(e.target.value)} required />
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-3 mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Parent/Guardian Name</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><User size={18} className="text-muted"/></span>
                                            <input type="text" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="e.g. Rajesh Gupta" value={parentName} onChange={e => setParentName(e.target.value)} required />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Parent Contact</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><Phone size={18} className="text-muted"/></span>
                                            <input type="text" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="+91..." value={parentPhone} onChange={e => setParentPhone(e.target.value)} required />
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        <div className="mb-3">
                            <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">College Email</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-0"><Mail size={18} className="text-muted"/></span>
                                <input type="email" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="name@college.edu" value={email} onChange={e => setEmail(e.target.value)} required />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label small fw-bold text-secondary text-uppercase tracking-wider">Password</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-0"><Lock size={18} className="text-muted"/></span>
                                <input type="password" className="form-control bg-light border-0 py-3 rounded-end-4" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 py-3 fw-bold rounded-4 shadow-sm mb-3 d-flex align-items-center justify-content-center gap-2" disabled={loading}>
                            {loading ? <RefreshCw className="spinning" size={20}/> : (isLogin ? 'Login Now' : 'Create Student ID')}
                        </button>

                        <div className="text-center mt-4">
                            <span className="text-muted small">
                                {isLogin ? "Don't have an ID?" : "Already have an ID?"}
                                <button type="button" className="btn btn-link text-primary p-0 ms-2 small fw-bold text-decoration-none" onClick={() => setIsLogin(!isLogin)}>
                                    {isLogin ? 'Sign Up for Free' : 'Login Here'}
                                </button>
                            </span>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  );
};

// Simple icon for the Info Pane
const TrendingUp = ({ className, size }) => (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
);

export default LoginPage;
