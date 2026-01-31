"use client";
import React from 'react';

export default function ResultsDashboard({ data, onTaskToggle, completedTasks = [] }) {
    if (!data) return null;

    // Helper to safely extract step output
    const getOutput = (title) => {
        const step = data.steps?.find(s => s.title === title);
        return step?.output || {};
    };

    // Check for Deadline Expired Step
    const deadlineStep = data.steps?.find(s => s.title === 'Deadline Check');
    if (deadlineStep?.output?.deadline_expired) {
        return (
            <div className="animate-slide-up" style={{ marginTop: '2rem', textAlign: 'center' }}>
                <div className="glass-card" style={{ padding: '3rem', maxWidth: '600px', margin: '0 auto', borderColor: 'var(--danger)' }}>
                    <h2 style={{ color: 'var(--danger)', marginBottom: '1rem' }}>Deadline Expired</h2>
                    <p style={{ color: '#cbd5e1' }}>The deadline has passed. Please set a new deadline.</p>
                </div>
            </div>
        );
    }

    // Extract Data from Steps
    const studyPlan = getOutput('Mission Analysis');
    const timelineData = getOutput('Tactical Timeline');
    const resourceData = getOutput('Intel Acquisition');
    const progress = getOutput('Operational Status');
    const risk = getOutput('Contingency Audit');

    const dailyTimeline = timelineData.Daily_Timeline || [];
    const totalDays = timelineData.Total_Days || 0;
    const resources = resourceData.Resources || [];

    // Calculate Completion Percentage
    const allTasks = dailyTimeline.flatMap(day => day.tasks_planned);
    const totalTaskCount = allTasks.length;
    const completedTaskCount = completedTasks.length;
    const completionPercentage = totalTaskCount > 0
        ? Math.round((completedTaskCount / totalTaskCount) * 100)
        : 0;

    return (
        <div className="animate-slide-up" style={{ marginTop: '2rem' }}>

            {/* Header Summary */}
            <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2.5rem', background: 'linear-gradient(to right, white, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Mission Plan Generated
                </h2>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1.5rem' }}>
                    <div className="glass-card" style={{ padding: '1rem 2rem', borderColor: 'var(--primary-glow)' }}>
                        <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>Est. Effort</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                            {studyPlan.Estimated_Effort || "N/A"}
                        </div>
                    </div>
                    <div className="glass-card" style={{ padding: '1rem 2rem', borderColor: 'var(--accent-glow)' }}>
                        <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>Total Days</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>
                            {totalDays} days
                        </div>
                    </div>
                </div>
            </header>

            {/* Overall Progress Bar */}
            <div className="glass-card" style={{ padding: '1.5rem 2rem', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '1rem', fontWeight: '600', color: '#f1f5f9' }}>Mission Progress</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{completionPercentage}%</span>
                </div>
                <div className="progress-container" style={{ margin: '0' }}>
                    <div className="progress-fill" style={{ width: `${completionPercentage}%` }}></div>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8', textAlign: 'right', marginTop: '0.5rem' }}>
                    {completedTaskCount} of {totalTaskCount} operations completed
                </div>
            </div>

            {/* Main Grid Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>

                {/* 1. Timeline & Tasks */}
                <section className="glass-card" style={{ padding: '2rem' }}>
                    <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>📅</span> Daily Operations
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {dailyTimeline.map((day, idx) => (
                            <div key={idx} style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <strong style={{ color: '#f1f5f9' }}>Day {day.day}</strong>
                                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{day.date}</span>
                                </div>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    {day.tasks_planned?.map((task, tIdx) => {
                                        const taskId = `day-${day.day}-task-${tIdx}`;
                                        const isCompleted = completedTasks.includes(taskId);
                                        return (
                                            <li key={tIdx} style={{
                                                marginBottom: '0.5rem',
                                                fontSize: '0.95rem',
                                                color: isCompleted ? '#64748b' : '#cbd5e1',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.8rem',
                                                textDecoration: isCompleted ? 'line-through' : 'none',
                                                transition: 'color 0.2s',
                                                background: isCompleted ? 'rgba(0,0,0,0.2)' : 'transparent',
                                                padding: '4px',
                                                borderRadius: '4px'
                                            }}>
                                                <input
                                                    type="checkbox"
                                                    checked={isCompleted}
                                                    onChange={() => onTaskToggle(taskId)}
                                                    style={{
                                                        accentColor: 'var(--primary)',
                                                        width: '18px',
                                                        height: '18px',
                                                        cursor: 'pointer',
                                                        opacity: 0.8
                                                    }}
                                                />
                                                <span>{task}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 2. Resources */}
                <section className="glass-card" style={{ padding: '2rem' }}>
                    <h3 style={{ color: 'var(--accent)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>🎓</span> Intel & Resources
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {resources.map((res, i) => (
                            <div key={i}>
                                <h4 style={{ color: '#e2e8f0', marginBottom: '0.8rem', fontSize: '1.1rem' }}>{res.task}</h4>

                                <div style={{ marginBottom: '1rem' }}>
                                    <h5 style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.5rem' }}>Recommended Searches (Smart Links):</h5>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        {/* Video Resources */}
                                        {res.video_resources?.map((vid, vIdx) => (
                                            <a key={vIdx} href={vid.url} target="_blank" rel="noopener noreferrer"
                                                style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', fontSize: '0.8rem', textDecoration: 'none', border: '1px solid rgba(239,68,68,0.3)' }}>
                                                ▶ {vid.label}
                                            </a>
                                        ))}

                                        {/* Article Resources */}
                                        {res.article_resources?.map((art, aIdx) => (
                                            <a key={aIdx} href={art.url} target="_blank" rel="noopener noreferrer"
                                                style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(59, 130, 246, 0.2)', color: '#93c5fd', fontSize: '0.8rem', textDecoration: 'none', border: '1px solid rgba(59,130,246,0.3)' }}>
                                                📄 {art.label}
                                            </a>
                                        ))}

                                        {/* GitHub Resources */}
                                        {res.github_resources?.map((git, gIdx) => (
                                            <a key={gIdx} href={git.url} target="_blank" rel="noopener noreferrer"
                                                style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(255, 255, 255, 0.1)', color: '#e2e8f0', fontSize: '0.8rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.2)' }}>
                                                💻 {git.label}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 3. Risk & Privacy */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <section className="glass-card" style={{ padding: '2rem', borderColor: (risk?.Miss_Deadline_Risk) === 'High' ? 'var(--danger)' : 'var(--success)' }}>
                        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: (risk?.Miss_Deadline_Risk) === 'High' ? '#f87171' : '#34d399' }}>
                            <span>⚠️</span> Risk Analysis
                        </h3>
                        <div style={{ marginBottom: '1rem' }}>
                            <span className={`status-badge ${(risk?.Miss_Deadline_Risk) === 'High' || (risk?.Miss_Deadline_Risk) === 'Critical' ? 'status-high' : (risk?.Miss_Deadline_Risk) === 'Medium' || (risk?.Miss_Deadline_Risk) === 'Elevated' ? 'status-med' : 'status-low'}`}>
                                Risk Level: {risk?.Miss_Deadline_Risk || "Low"}
                            </span>
                        </div>
                        {/* risk_reasons removed in refactor */}
                        {risk?.Mitigation_Strategies?.length > 0 && (
                            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                <strong style={{ color: '#e2e8f0', fontSize: '0.9rem' }}>Mitigation Strategies:</strong>
                                <ul style={{ paddingLeft: '1.5rem', color: '#94a3b8', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                    {risk?.Mitigation_Strategies?.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </div>
                        )}
                    </section>
                </div>

            </div>
        </div>
    );
}
