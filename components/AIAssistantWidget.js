"use client";
import React, { useState } from 'react';

export default function AIAssistantWidget({ onLaunch, status, agentMessage }) {
    const [input, setInput] = useState('');
    const [deadline, setDeadline] = useState('');

    const handleSubmit = () => {
        if (!input || !deadline) return;
        onLaunch(input, deadline);
    };

    return (
        <div className="bento-card col-span-2 row-span-2" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #2e1065 100%)', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <div className="card-title" style={{ color: 'white' }}>
                AI Assistant ✦
                <button className="icon-btn" style={{ fontSize: '0.8rem' }}>↗</button>
            </div>

            {/* Chat Area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <div style={{
                    width: '80px', height: '80px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #A855F7 0%, #3B82F6 100%)',
                    boxShadow: '0 0 30px rgba(168, 85, 247, 0.4)',
                    marginBottom: '16px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2rem'
                }}>
                    🤖
                </div>

                {status === 'idle' && (
                    <div style={{ textAlign: 'center', color: '#E2E8F0' }}>
                        <p style={{ fontWeight: 600 }}>Hi, Anastasiia!</p>
                        <p style={{ fontSize: '0.9rem', color: '#94A3B8' }}>Ready to plan your next assignment?</p>
                    </div>
                )}

                {status === 'processing' && (
                    <div style={{ textAlign: 'center', color: '#E2E8F0', animation: 'pulse 1.5s infinite' }}>
                        <p style={{ fontWeight: 600 }}>Agents Working...</p>
                        <p style={{ fontSize: '0.9rem', color: '#A855F7' }}>{agentMessage || "Analyzing..."}</p>
                    </div>
                )}

                {status === 'complete' && (
                    <div style={{ textAlign: 'center', color: '#E2E8F0' }}>
                        <p style={{ fontWeight: 600 }}>Plan Generated! 🎉</p>
                        <p style={{ fontSize: '0.9rem', color: '#10B981' }}>Check the dashboard widgets.</p>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div style={{
                background: 'rgba(0,0,0,0.3)',
                borderRadius: '16px',
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
            }}>
                <textarea
                    placeholder="Describe your assignment..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={status === 'processing'}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'white',
                        resize: 'none',
                        outline: 'none',
                        fontSize: '0.9rem',
                        padding: '8px'
                    }}
                    rows={2}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px 8px 8px' }}>
                    <input
                        type="date"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        disabled={status === 'processing'}
                        style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: 'none',
                            color: 'white',
                            borderRadius: '8px',
                            padding: '4px 8px',
                            fontSize: '0.8rem'
                        }}
                    />
                    <button
                        onClick={handleSubmit}
                        disabled={status === 'processing' || !input || !deadline}
                        style={{
                            background: 'var(--primary)',
                            border: 'none',
                            borderRadius: '50%',
                            width: '32px', height: '32px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'white', cursor: 'pointer',
                            boxShadow: '0 0 10px var(--primary)'
                        }}
                    >
                        ➤
                    </button>
                </div>
            </div>
        </div>
    );
}
