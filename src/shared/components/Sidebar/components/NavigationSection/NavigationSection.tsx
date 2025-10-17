import React from 'react';
import { NavItem } from '../NavItem/NavItem';
import { NAVIGATION_ITEMS } from '../../../../constants';

export const NavigationSection: React.FC = () => {
    return (
        <div className="nav-section">
            <h3 className="nav-title">Navigation</h3>
            {NAVIGATION_ITEMS.map((item) => (
                <NavItem key={item.to} to={item.to} icon={item.icon} testId={item.testId}>
                    {item.label}
                </NavItem>
            ))}
        </div>
    );
};