import React, { useState } from 'react';
import { 
  ClipboardList, 
  Code, 
  CheckCircle2, 
  HelpCircle, 
  FileEdit,
  Play,
  Send,
  Timer,
  Search
} from 'lucide-react';

const AssignmentsView = ({ student }) => {
  const [activeTask, setActiveTask] = useState(null);
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'Success' or null
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  
  const [localAssignments, setLocalAssignments] = useState([
    { id: 1, subject: 'Data Structures', type: 'Coding', title: 'Implement a Linked List', status: 'Pending', duration: '45 mins' },
    { id: 2, subject: 'Machine Learning', type: 'MCQ', title: 'Neural Networks Basics', status: 'Pending', duration: '20 mins' },
    { id: 3, subject: 'Operating Systems', type: 'Subjective', title: 'Process Scheduling Algorithms', status: 'Completed', score: 18, total: 20 },
    { id: 4, subject: 'Computer Networks', type: 'MCQ', title: 'TCP/IP Model Quiz', status: 'Pending', duration: '15 mins' },
    { id: 5, subject: 'Machine Learning', type: 'Coding', title: 'Remedial: Linear Regression Implementation', status: 'Pending', duration: '60 mins', isAIRecommended: true },
  ]);

  const filteredAssignments = localAssignments.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase()) || 
                         a.subject.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || a.type === typeFilter;
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleExitTask = (isSubmission = false) => {
    const message = isSubmission 
      ? "Are you sure you want to submit your response?" 
      : "Warning: Leaving now will submit your current progress as final. Continue?";
    
    if (window.confirm(message)) {
      if (activeTask) {
        setLocalAssignments(prev => prev.map(a => 
          a.id === activeTask.id ? { ...a, status: 'Completed', score: Math.round(Math.random() * 5) + 15, total: 20 } : a
        ));
      }
      setActiveTask(null);
      setSubmissionStatus('Success');
      setTimeout(() => setSubmissionStatus(null), 4000);
    }
  };

  const renderTaskInterface = () => {
    if (activeTask.type === 'Coding') {
      return (
        <div className="card p-4 border-0 shadow-lg rounded-4 bg-dark text-white">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0 text-info"><Code size={24} className="me-2"/> Coding Challenge: {activeTask.title}</h5>
            <span className="badge bg-warning text-dark"><Timer size={14} className="me-1"/> 44:52 remaining</span>
          </div>
          <p className="text-secondary small mb-4">Question: Write a Python function to reverse a singly linked list in-place.</p>
          <div className="bg-black p-3 rounded-3 mb-4 font-monospace" style={{ minHeight: '300px', border: '1px solid #333' }}>
            <div className="text-success"># Write your code here</div>
            <div className="text-info">def</div> reverse_list(head):<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;prev = <span className="text-warning">None</span><br/>
            &nbsp;&nbsp;&nbsp;&nbsp;current = head<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;...
          </div>
          <div className="d-flex gap-3">
             <button className="btn btn-outline-info d-flex align-items-center gap-2"><Play size={18}/> Run Code</button>
             <button className="btn btn-primary px-5 fw-bold" onClick={() => handleExitTask(true)}>Submit Assignment</button>
          </div>
        </div>
      );
    }
    
    if (activeTask.type === 'MCQ') {
        return (
          <div className="card p-5 border-0 shadow-lg rounded-4 bg-white">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
              <h5 className="fw-bold mb-0 text-primary"><HelpCircle size={24} className="me-2"/> Quiz: {activeTask.title}</h5>
              <span className="text-muted"><Timer size={16}/> 14:02</span>
            </div>
            <div className="mb-5">
                <p className="h5 fw-bold mb-4">Question 3 of 10: Which layer of the OSI model is responsible for reliable end-to-end delivery of data?</p>
                <div className="d-grid gap-3">
                    {['Physical Layer', 'Data Link Layer', 'Transport Layer', 'Network Layer'].map((opt, i) => (
                        <div key={i} className="p-3 border rounded-3 hover-bg-light cursor-pointer transition-all d-flex align-items-center gap-3">
                            <div className="rounded-circle border d-flex align-items-center justify-content-center" style={{width: 24, height: 24}}>{String.fromCharCode(65 + i)}</div>
                            {opt}
                        </div>
                    ))}
                </div>
            </div>
            <div className="d-flex justify-content-between">
                <button className="btn btn-outline-secondary px-4">Previous</button>
                <button className="btn btn-primary px-5 fw-bold" onClick={() => handleExitTask(true)}>Submit Quiz</button>
            </div>
          </div>
        );
    }

    if (activeTask.type === 'Subjective') {
        return (
          <div className="card p-5 border-0 shadow-lg rounded-4 bg-white">
            <h5 className="fw-bold mb-4 text-primary"><FileEdit size={24} className="me-2"/> Subjective: {activeTask.title}</h5>
            <div className="mb-4">
                <p className="fw-bold fs-5">Explain the concept of 'Shortest Job First' scheduling algorithm and compare it with 'Round Robin'.</p>
                <textarea className="form-control" rows="10" placeholder="Type your detailed answer here... (Min 250 words)"></textarea>
            </div>
            <div className="d-flex justify-content-end gap-3">
                <button className="btn btn-outline-primary px-4">Save Draft</button>
                <button className="btn btn-primary px-5 fw-bold" onClick={() => handleExitTask(true)}>Submit to AI Evaluator</button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="container-fluid py-4 min-vh-100 bg-light p-5">
      {submissionStatus && (
        <div className="position-fixed top-0 start-50 translate-middle-x mt-4 z-index-master">
          <div className="alert alert-success shadow-lg border-0 rounded-pill px-4 py-2 d-flex align-items-center gap-3 animate-bounce">
            <CheckCircle2 size={20} />
            <span className="fw-bold">Assignment Submitted Successfully! Internal marks updated.</span>
          </div>
        </div>
      )}
      <div className="row mt-5">
        <div className="col-12 mb-4">
          <div className="d-flex justify-content-between align-items-end flex-wrap gap-4">
            <div>
               <h2 className="fw-bold mb-1 d-flex align-items-center gap-3">
                <ClipboardList className="text-primary" size={32} /> assignments & Internals
              </h2>
              <p className="text-muted">Assignments contribute 20% to your total Internal marks.</p>
            </div>
            
            {!activeTask && (
              <div className="d-flex gap-3 align-items-center bg-white p-2 rounded-4 shadow-sm">
                <select 
                  className="form-select border-0 bg-light rounded-pill px-3" 
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <option value="All">All Types</option>
                  <option value="Coding">Coding</option>
                  <option value="MCQ">MCQ</option>
                  <option value="Subjective">Subjective</option>
                </select>
                <select 
                  className="form-select border-0 bg-light rounded-pill px-3" 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>
                <div className="vr mx-1"></div>
                <div className="input-group input-group-sm" style={{width: 200}}>
                  <span className="input-group-text bg-transparent border-0"><Search size={16}/></span>
                  <input 
                    type="text" 
                    className="form-control border-0 bg-transparent font-semibold" 
                    placeholder="Search tasks..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
            )}

            {activeTask && (
              <button 
                className="btn btn-outline-danger btn-sm mb-2 rounded-pill px-3 shadow-sm" 
                onClick={() => handleExitTask(false)}
              >
                Exit & Submit
              </button>
            )}
          </div>
        </div>

        {!activeTask ? (
          <div className="col-12">
            <div className="row g-4">
              {filteredAssignments.map((assignment) => (
                <div className="col-md-6 col-lg-4" key={assignment.id}>
                  <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden hover-translate transition-all">
                    <div className="p-4">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <span className={`badge rounded-pill px-3 py-2 ${
                            assignment.type === 'Coding' ? 'bg-dark text-info' : 
                            assignment.type === 'MCQ' ? 'bg-primary-subtle text-primary' : 
                            'bg-violet-subtle text-violet'
                        }`}>
                          {assignment.type === 'Coding' ? <Code size={12} className="me-1"/> : 
                           assignment.type === 'MCQ' ? <HelpCircle size={12} className="me-1"/> : 
                           <FileEdit size={12} className="me-1"/>}
                          {assignment.type}
                        </span>
                        {assignment.status === 'Completed' ? (
                          <div className="text-success small fw-bold"><CheckCircle2 size={16} className="me-1"/> Graded</div>
                        ) : (
                          <div className="text-warning small fw-bold">Due in 3 days</div>
                        )}
                      </div>
                      <h5 className="fw-bold mb-2">{assignment.title}</h5>
                      <div className="d-flex align-items-center gap-2 mb-4">
                        <p className="text-secondary small mb-0">{assignment.subject}</p>
                        {assignment.isAIRecommended && (
                          <span className="badge bg-purple-subtle text-purple rounded-pill" style={{fontSize: 10, backgroundColor: '#f5f3ff', color: '#7c3aed'}}>
                            AI Suggested
                          </span>
                        )}
                      </div>
                      
                      {assignment.status === 'Completed' ? (
                        <div className="bg-light p-3 rounded-3 mt-auto">
                            <div className="d-flex justify-content-between align-items-center">
                                <span className="small text-muted">Internal Score</span>
                                <span className="fw-bold text-dark">{assignment.score}/{assignment.total}</span>
                            </div>
                            <div className="progress mt-2" style={{height: 6}}>
                                <div className="progress-bar bg-success" style={{width: `${(assignment.score/assignment.total)*100}%`}}></div>
                            </div>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setActiveTask(assignment)}
                          className="btn btn-primary w-100 rounded-pill py-2 fw-bold d-flex align-items-center justify-content-center gap-2"
                        >
                          Start Assignment <Send size={16}/>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="col-12">
            {renderTaskInterface()}
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignmentsView;
