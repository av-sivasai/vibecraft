"use client";
import React from 'react';

export default function StatsWidget({ data, completedCount }) {
    const totalTasks = data?.Tasks?.length || 0;

    // Calculate mock "points" based on completion
    const points = completedCount * 150;
    const maxPoints = totalTasks * 150;

    const percentage = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0;

    return (
        <div className="bento-card col-span-2 row-span-1" style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}>

            <div style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '2rem', fontWeight: 700 }}>{points}<span style={{ fontSize: '1rem', color: '#94A3B8' }}>/{maxPoints || 1500}</span></h3>
                <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>XP Points</p>
                <span style={{ fontSize: '0.8rem', color: '#10B981' }}>↑ 240 this week</span>
            </div>

            <div style={{ width: '1px', height: '60%', background: 'rgba(255,255,255,0.1)' }}></div>

            <div style={{ textAlign: 'center' }}>
                {/* Circle Progress Visual */}
                <div style={{
                    width: '80px', height: '80px', borderRadius: '50%',
                    border: '4px solid #A855F7',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.2rem', fontWeight: 'bold'
                }}>
                    {percentage}%
                </div>
                <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginTop: '8px' }}>Progress</p>
            </div>

        </div>
    );
}
