import { useAppDispatch } from '@/shared/infrastructure/store/hooks';
import { addNotification } from '@/shared/infrastructure/store/slices/uiSlice';

/**
 * Service hook for managing notifications
 * Single Responsibility: Notification management only
 * 
 * Follows Interface Segregation Principle:
 * - Only exposes notification-related methods
 * - Clients don't depend on methods they don't use
 */
export const useNotificationService = () => {
    const dispatch = useAppDispatch();

    const showSuccessNotification = (message: string) => {
        dispatch(addNotification({
            type: 'success',
            message,
        }));
    };

    const showErrorNotification = (message: string) => {
        dispatch(addNotification({
            type: 'error',
            message,
        }));
    };

    const showWarningNotification = (message: string) => {
        dispatch(addNotification({
            type: 'warning',
            message,
        }));
    };

    const showInfoNotification = (message: string) => {
        dispatch(addNotification({
            type: 'info',
            message,
        }));
    };

    return {
        showSuccessNotification,
        showErrorNotification,
        showWarningNotification,
        showInfoNotification,
    };
};