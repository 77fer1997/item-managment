import React from 'react';
import './StatCard.css';

interface StatCardProps {
    icon: string;
    number: number;
    label: string;
}

/**
 * StatCard Component
 * Single Responsibility: Render a single statistic card
 */
export const StatCard: React.FC<StatCardProps> = ({ icon, number, label }) => {
    return (
        <div className="stat-card" data-testid={`total-${label.toLowerCase().replace(' ', '-')}-stat`}>
            <div className="stat-icon">{icon}</div>
            <div className="stat-content">
                <div className="stat-number" data-testid={`${label.toLowerCase().replace(' ', '-')}-number`}>{number}</div>
                <div className="stat-label">{label}</div>
            </div>
        </div>
    );
};