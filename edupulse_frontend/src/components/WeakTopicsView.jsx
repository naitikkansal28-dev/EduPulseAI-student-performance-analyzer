import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AlertCircle, CheckCircle, HelpCircle, ArrowRight, Target } from 'lucide-react';

const WeakTopicsView = ({ student }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (student?.id) {
            axios.get(`${import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'}/api/weak-topics/${student.id}/`)
                .then(res => {
                    setData(res.data.weak_topics);
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [student]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Weak': return 'danger';
            case 'Average': return 'warning';
            case 'Strong': return 'success';
            default: return 'primary';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Weak': return <AlertCircle className="text-danger" size={20} />;
            case 'Average': return <HelpCircle className="text-warning" size={20} />;
            case 'Strong': return <CheckCircle className="text-success" size={20} />;
            default: return null;
        }
    };

    if (loading) return (
        <div className="p-5 text-center vh-100 d-flex flex-column align-items-center justify-content-center bg-white rounded-5 shadow-sm m-4">
            <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
                <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted fw-medium">Analyzing your academic footprint...</p>
        </div>
    );

    return (
        <div className="p-4 fade-in">
            <div className="d-flex align-items-center justify-content-between mb-4">
                <div>
                    <h2 className="fw-bold text-dark mb-1">Weak Topic Detection</h2>
                    <p className="text-muted d-flex align-items-center gap-2">
                        <Target size={18} className="text-primary" />
                        Granular performance analysis and personalized study paths
                    </p>
                </div>
                <div className="bg-white p-3 rounded-4 shadow-sm border d-none d-md-block">
                    <div className="d-flex gap-4">
                        <div className="text-center">
                            <div className="fw-bold text-danger">{data.filter(t => t.status === 'Weak').length}</div>
                            <small className="text-muted smaller fw-bold uppercase">Weak</small>
                        </div>
                        <div className="vr text-light"></div>
                        <div className="text-center">
                            <div className="fw-bold text-warning">{data.filter(t => t.status === 'Average').length}</div>
                            <small className="text-muted smaller fw-bold uppercase">Avg</small>
                        </div>
                        <div className="vr text-light"></div>
                        <div className="text-center">
                            <div className="fw-bold text-success">{data.filter(t => t.status === 'Strong').length}</div>
                            <small className="text-muted smaller fw-bold uppercase">Strong</small>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-lg rounded-5 overflow-hidden glass-card">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0 custom-table">
                        <thead>
                            <tr className="bg-primary bg-opacity-10">
                                <th className="ps-4 py-4 border-0 text-primary fw-bold">Subject & Topic</th>
                                <th className="py-4 border-0 text-primary fw-bold text-center">Score & Mastery</th>
                                <th className="py-4 border-0 text-primary fw-bold text-center">Status</th>
                                <th className="pe-4 py-4 border-0 text-primary fw-bold">AI Recommendation</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data && data.length > 0 ? data.map((item, index) => (
                                <tr key={index} className="border-bottom border-light">
                                    <td className="ps-4 py-4">
                                        <div className="d-flex flex-column">
                                            <span className="badge bg-light text-primary border border-primary border-opacity-10 align-self-start mb-1 px-2 py-1" style={{fontSize: '0.65rem'}}>
                                                {item.subject}
                                            </span>
                                            <span className="fw-bold text-dark fs-5">{item.topic}</span>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <div className="mx-auto" style={{ maxWidth: '160px' }}>
                                            <div className="d-flex align-items-center justify-content-between mb-1">
                                                <span className="smaller fw-bold text-muted">{item.percentage}%</span>
                                            </div>
                                            <div className="progress bg-light" style={{ height: '8px', borderRadius: '10px' }}>
                                                <div 
                                                    className={`progress-bar bg-${getStatusColor(item.status)} rounded-pill progress-bar-striped progress-bar-animated`} 
                                                    role="progressbar" 
                                                    style={{ width: `${item.percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 text-center">
                                        <div className={`d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill bg-${getStatusColor(item.status)} bg-opacity-10 text-${getStatusColor(item.status)} fw-bold`}>
                                            {getStatusIcon(item.status)}
                                            <span style={{ fontSize: '0.9rem' }}>{item.status}</span>
                                        </div>
                                    </td>
                                    <td className="pe-4 py-4">
                                        {item.status === 'Weak' ? (
                                            <div className="suggestion-box p-3 rounded-4 border-start border-4 border-danger">
                                                <p className="mb-0 text-dark small fw-medium">
                                                    <span className="text-danger fw-bold me-1">Suggestion:</span>
                                                    {item.suggestion}
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="p-3 rounded-4 bg-light border-start border-4 border-success opacity-75">
                                                <p className="mb-0 text-muted small fw-medium italic">
                                                    Great work! Keep maintaining your focus on this topic.
                                                </p>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="4" className="text-center py-5">
                                        <div className="py-5">
                                            <div className="bg-light d-inline-block p-4 rounded-circle mb-3">
                                                <Target size={40} className="text-muted opacity-50" />
                                            </div>
                                            <h4 className="text-dark fw-bold">No Data Points Yet</h4>
                                            <p className="text-muted mx-auto" style={{maxWidth: '300px'}}>
                                                Start adding topic-wise marks to see your performance analysis here.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .suggestion-box {
                    background: linear-gradient(to right, rgba(220, 53, 69, 0.05), transparent);
                }
                .custom-table tr {
                    transition: all 0.2s ease;
                }
                .custom-table tr:hover {
                    background-color: rgba(13, 110, 253, 0.02);
                    transform: translateX(5px);
                }
                .glass-card {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .fade-in {
                    animation: fadeIn 0.5s ease-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .smaller { font-size: 0.75rem; }
                .tracking-wider { letter-spacing: 0.05em; }
            `}} />
        </div>
    );
};

export default WeakTopicsView;
