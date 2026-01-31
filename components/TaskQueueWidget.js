"use client";
import React from 'react';

export default function TaskQueueWidget({ tasks, completedTasks = [], onToggle }) {
    // Sort: Incomplete first
    const sortedTasks = tasks ? [...tasks].sort((a, b) => {
        const aDone = completedTasks.includes(a.task);
        const bDone = completedTasks.includes(b.task);
        if (aDone === bDone) return 0;
        return aDone ? 1 : -1;
    }) : [];

    return (
        <div className="bento-card col-span-2 row-span-2">
            <div className="card-title">
                Task Queue
                <button className="icon-btn" style={{ fontSize: '0.8rem' }}>View All</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', flex: 1 }}>
                {!tasks || tasks.length === 0 ? (
                    <div style={{ color: '#94A3B8', textAlign: 'center', marginTop: '20px' }}>
                        Ask AI to generate tasks...
                    </div>
                ) : (
                    sortedTasks.slice(0, 5).map((t, i) => {
                        const isDone = completedTasks.includes(t.task);
                        return (
                            <div key={i} style={{
                                background: '#1E2330', borderRadius: '16px', padding: '16px',
                                opacity: isDone ? 0.6 : 1, transition: 'all 0.3s'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: isDone ? '#94A3B8' : 'white', textDecoration: isDone ? 'line-through' : 'none' }}>
                                        {t.task}
                                    </h4>
                                </div>

                                {/* Progress Bar (Mock) */}
                                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden', marginBottom: '12px' }}>
                                    <div style={{
                                        height: '100%',
                                        width: isDone ? '100%' : '20%',
                                        background: isDone ? '#10B981' : '#A855F7',
                                        transition: 'width 0.4s'
                                    }}></div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{isDone ? 'Completed' : 'Pending'}</span>
                                    <button
                                        onClick={() => onToggle(t.task)}
                                        style={{
                                            padding: '6px 16px',
                                            borderRadius: '20px',
                                            background: isDone ? 'transparent' : 'white',
                                            color: isDone ? '#10B981' : 'black',
                                            border: isDone ? '1px solid #10B981' : 'none',
                                            fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer'
                                        }}
                                    >
                                        {isDone ? 'Undo' : 'Complete'}
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
