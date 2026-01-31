"use client";
import React from 'react';

export default function Sidebar() {
    return (
        <aside style={{
            width: 'var(--sidebar-width)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '32px 0',
            borderRight: '1px solid rgba(255,255,255,0.05)',
            background: 'var(--bg-main)'
        }}>
            {/* Logo */}
            <div style={{ marginBottom: '48px', fontSize: '1.5rem', fontWeight: 'bold' }}>
                <span style={{ color: 'var(--primary)' }}>///</span>
            </div>

            {/* Nav Items */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <button className="icon-btn nav-item active">🏠</button>
                <button className="icon-btn nav-item">📦</button>
                <button className="icon-btn nav-item">⚙️</button>
            </nav>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <button className="icon-btn nav-item">❓</button>
                <button className="icon-btn nav-item">🚪</button>
            </div>
        </aside>
    );
}
