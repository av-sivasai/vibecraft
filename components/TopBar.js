"use client";
import React from 'react';

export default function TopBar() {
    return (
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '24px'
        }}>
            <div>
                <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Overview</h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                {/* Search */}
                <div style={{
                    background: 'var(--bg-card)',
                    padding: '10px 20px',
                    borderRadius: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '300px',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}>
                    <span>🔍</span>
                    <input
                        type="text"
                        placeholder="Start searching here..."
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'white',
                            outline: 'none',
                            width: '100%'
                        }}
                    />
                </div>

                {/* User */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button className="icon-btn" style={{ background: '#2E1065', color: '#A855F7' }}>🔔</button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Anastasiia H.</div>
                            <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>AI Course</div>
                        </div>
                        <div style={{
                            width: '40px', height: '40px', background: '#e2e8f0', borderRadius: '50%',
                            backgroundImage: 'url("https://api.dicebear.com/7.x/avataaars/svg?seed=Anastasiia")',
                            backgroundSize: 'cover'
                        }} />
                    </div>
                </div>
            </div>
        </header>
    );
}
