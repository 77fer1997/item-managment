import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../../infrastructure/store/hooks';
import { removeNotification } from '../../infrastructure/store/slices/uiSlice.js';
import './NotificationContainer.css';

export const NotificationContainer: React.FC = () => {
    const notifications = useAppSelector((state) => state.ui.notifications);
    const dispatch = useAppDispatch();

    useEffect(() => {
        notifications.forEach((notification) => {
            const timer = setTimeout(() => {
                dispatch(removeNotification(notification.id));
            }, 5000); // Auto-remove after 5 seconds

            return () => clearTimeout(timer);
        });
    }, [notifications, dispatch]);

    if (notifications.length === 0) return null;

    return (
        <div className="notification-container">
            {notifications.map((notification) => (
                <div
                    key={notification.id}
                    className={`notification notification-${notification.type}`}
                    data-testid="notification"
                >
                    <div className="notification-content">
                        <span className="notification-icon">
                            {notification.type === 'success' && '✅'}
                            {notification.type === 'error' && '❌'}
                            {notification.type === 'warning' && '⚠️'}
                            {notification.type === 'info' && 'ℹ️'}
                        </span>
                        <span className="notification-message">{notification.message}</span>
                    </div>
                    <button
                        className="notification-close"
                        onClick={() => dispatch(removeNotification(notification.id))}
                        aria-label="Close notification"
                    >
                        ×
                    </button>
                </div>
            ))}
        </div>
    );
};