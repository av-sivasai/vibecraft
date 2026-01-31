"use client";
import React from 'react';

const steps = [
    { id: 'analyzer', label: 'Task Analyzer', icon: '🔍' },
    { id: 'planner', label: 'Timeline Planner', icon: 'Cb' },
    { id: 'hunter', label: 'Resource Hunter', icon: '📚' },
    { id: 'checker', label: 'Progress Checker', icon: '📈' },
    { id: 'risk', label: 'Risk Analysis', icon: '🛡️' }
];

export default function AgentVisualizer({ activeStep }) {
    return (
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', textAlign: 'center', color: 'var(--primary)' }}>
                AI Agent Orchestration
            </h3>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                {steps.map((step, index) => {
                    const isActive = activeStep === step.id;
                    const isPast = steps.findIndex(s => s.id === activeStep) > index;

                    return (
                        <div key={step.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, minWidth: '80px' }}>
                            <div
                                className={isActive ? "active-node" : "node"}
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    background: isActive ? 'var(--primary)' : (isPast ? 'var(--success)' : 'rgba(255,255,255,0.05)'),
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.5rem',
                                    marginBottom: '0.5rem',
                                    border: isActive ? '2px solid white' : '1px solid var(--glass-border)',
                                    boxShadow: isActive ? '0 0 20px var(--primary-glow)' : 'none',
                                    transition: 'all 0.5s ease',
                                    position: 'relative'
                                }}
                            >
                                {step.icon}
                                {isActive && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '-4px', left: '-4px', right: '-4px', bottom: '-4px',
                                        borderRadius: '50%',
                                        border: '2px solid var(--primary)',
                                        animation: 'pulse-glow 1.5s infinite'
                                    }} />
                                )}
                            </div>
                            <span style={{
                                fontSize: '0.85rem',
                                fontWeight: isActive ? 700 : 400,
                                color: isActive ? 'white' : 'rgba(255,255,255,0.6)',
                                textAlign: 'center'
                            }}>
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
