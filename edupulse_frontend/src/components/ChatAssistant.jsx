import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, User, Bot, Sparkles, MessageSquare, ArrowRight, RefreshCw } from 'lucide-react';

const ChatAssistant = ({ student }) => {
    const [messages, setMessages] = useState([
        { type: 'bot', text: `Hi ${student?.name || 'there'}! I'm your EduPulse AI Assistant. How can I help you today?` }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (customMessage = null) => {
        const messageText = customMessage || input;
        if (!messageText.trim()) return;

        // Add user message
        const newMessages = [...messages, { type: 'user', text: messageText }];
        setMessages(newMessages);
        setInput('');
        setLoading(true);

        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'}/api/chat/`, {
                student_id: student.id,
                message: messageText
            });

            // Add bot response
            setMessages([...newMessages, { type: 'bot', text: response.data.reply }]);
        } catch (error) {
            console.error("Chat Error:", error);
            setMessages([...newMessages, { type: 'bot', text: "Sorry, I'm having trouble connecting to the server. Please check your connection." }]);
        } finally {
            setLoading(false);
        }
    };

    const quickActions = [
        { label: "Check Performance", query: "What is my performance?" },
        { label: "Weak Topics", query: "What are my weak topics?" },
        { label: "Study Plan", query: "How can I improve my score?" }
    ];

    return (
        <div className="chat-container p-4 fade-in" style={{ height: 'calc(100vh - 40px)', display: 'flex', flexDirection: 'column' }}>
            <div className="mb-4 d-flex align-items-center justify-content-between">
                <div>
                    <h2 className="fw-bold text-dark mb-1">AI Chat Assistant</h2>
                    <p className="text-muted d-flex align-items-center gap-2">
                        <Sparkles size={18} className="text-primary" />
                        Ask about your performance, weak topics, or get a study plan
                    </p>
                </div>
            </div>

            <div className="card border-0 shadow-lg rounded-5 overflow-hidden glass-card flex-grow-1 d-flex flex-column">
                {/* Chat Messages */}
                <div className="chat-messages p-4 flex-grow-1 overflow-auto" style={{ background: 'rgba(248, 250, 252, 0.5)' }}>
                    {messages.map((msg, index) => (
                        <div key={index} className={`d-flex ${msg.type === 'user' ? 'justify-content-end' : 'justify-content-start'} mb-4`}>
                            <div className={`d-flex gap-3 max-w-75 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 shadow-sm ${msg.type === 'user' ? 'bg-primary text-white' : 'bg-white text-primary'}`} style={{ width: 40, height: 40 }}>
                                    {msg.type === 'user' ? <User size={20} /> : <Bot size={20} />}
                                </div>
                                <div className={`p-3 rounded-4 shadow-sm ${msg.type === 'user' ? 'bg-primary text-white rounded-tr-0' : 'bg-white text-dark rounded-tl-0 border'}`}>
                                    <p className="mb-0 small fw-medium" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div className="d-flex justify-content-start mb-4">
                            <div className="d-flex gap-3">
                                <div className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: 40, height: 40 }}>
                                    <RefreshCw size={20} className="animate-spin" />
                                </div>
                                <div className="p-3 rounded-4 bg-white border shadow-sm">
                                    <div className="typing-indicator d-flex gap-1">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-top">
                    {/* Quick Buttons */}
                    <div className="d-flex flex-wrap gap-2 mb-3">
                        {quickActions.map((action, i) => (
                            <button 
                                key={i} 
                                onClick={() => handleSend(action.query)}
                                className="btn btn-outline-primary btn-sm rounded-pill px-3 py-2 fw-bold bg-primary bg-opacity-05 border-opacity-25"
                                disabled={loading}
                            >
                                {action.label}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="input-group">
                        <input 
                            type="text" 
                            className="form-control form-control-lg border-0 bg-light rounded-start-pill px-4 fs-6" 
                            placeholder="Type your message here..." 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={loading}
                        />
                        <button 
                            type="submit" 
                            className="btn btn-primary px-4 rounded-end-pill d-flex align-items-center justify-content-center gap-2"
                            disabled={loading || !input.trim()}
                        >
                            <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>

            <style>{`
                .rounded-tr-0 { border-top-right-radius: 0 !important; }
                .rounded-tl-0 { border-top-left-radius: 0 !important; }
                .max-w-75 { max-width: 75%; }
                .bg-primary-bg-opacity-05 { background-color: rgba(79, 70, 229, 0.05); }
                
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .animate-spin { animation: spin 2s linear infinite; }

                .typing-indicator span {
                    width: 6px;
                    height: 6px;
                    background: #4f46e5;
                    border-radius: 50%;
                    display: inline-block;
                    animation: bounce 1.4s infinite ease-in-out both;
                }
                .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
                .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
                @keyframes bounce {
                    0%, 80%, 100% { transform: scale(0); }
                    40% { transform: scale(1.0); }
                }

                .glass-card {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
            `}</style>
        </div>
    );
};

export default ChatAssistant;
