"use client";
import React from 'react';

export default function CalendarWidget({ timeline }) {
    const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const today = new Date().getDay(); // 0-6

    return (
        <div className="bento-card col-span-1 row-span-2">
            <div className="card-title">
                Calendar (2)
                <button className="icon-btn" style={{ width: '24px', height: '24px', fontSize: '0.8rem' }}>↗</button>
            </div>

            {/* Week Row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                {days.map((d, i) => (
                    <div key={d} style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                        opacity: i === today ? 1 : 0.5
                    }}>
                        <span style={{ fontSize: '0.8rem' }}>{d}</span>
                        <div style={{
                            width: '32px', height: '32px', borderRadius: '50%',
                            background: i === today ? 'white' : 'transparent',
                            color: i === today ? 'black' : 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 600
                        }}>
                            {10 + i} {/* Mock Dates */}
                        </div>
                    </div>
                ))}
            </div>

            {/* Timeline List */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Placeholder Items if empty, or render actual from timeline */}
                {!timeline ? (
                    <div style={{ color: '#94A3B8', textAlign: 'center', marginTop: '20px' }}>No active plan</div>
                ) : (
                    Object.entries(timeline.Daily_Plan).slice(0, 3).map(([day, tasks], i) => (
                        <div key={day} style={{
                            background: '#1E2330', borderRadius: '16px', padding: '16px',
                            borderLeft: i === 0 ? '4px solid #A855F7' : 'none'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94A3B8', marginBottom: '8px' }}>
                                <span>{day}</span>
                                <div style={{ display: 'flex' }}>👥</div>
                            </div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                                {tasks[0]?.task || "Free Day"}
                            </div>
                            {tasks.length > 1 && <span style={{ fontSize: '0.75rem', color: '#A855F7' }}>+{tasks.length - 1} more</span>}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
