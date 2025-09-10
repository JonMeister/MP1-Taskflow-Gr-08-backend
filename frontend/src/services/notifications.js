/**
 * @fileoverview Advanced notification system for user feedback
 * @module services/notifications
 * @author Nova Five Web Development
 * @version 1.0.0
 * @description This module provides a comprehensive notification system with:
 * - Multiple notification types (success, error, warning, info)
 * - Auto-dismiss functionality with progress bar
 * - Smooth animations and transitions
 * - Mobile-responsive design
 * - Accessibility features
 */

/**
 * Notification types and their configurations
 */
const NOTIFICATION_TYPES = {
    success: {
        icon: '✓',
        title: 'Éxito',
        duration: 4000
    },
    error: {
        icon: '✕',
        title: 'Error',
        duration: 6000
    },
    warning: {
        icon: '⚠',
        title: 'Advertencia',
        duration: 5000
    },
    info: {
        icon: 'ℹ',
        title: 'Información',
        duration: 4000
    }
};

/**
 * Creates and displays a notification toast
 * 
 * @function showNotification
 * @param {string} type - The type of notification (success, error, warning, info)
 * @param {string} message - The message to display
 * @param {Object} options - Additional options for the notification
 * @param {string} [options.title] - Custom title for the notification
 * @param {number} [options.duration] - Duration in milliseconds (0 = no auto-dismiss)
 * @param {boolean} [options.closable] - Whether the notification can be closed manually
 * @returns {Object} The notification element for further manipulation
 * 
 * @example
 * // Success notification
 * showNotification('success', 'Contraseña actualizada correctamente');
 * 
 * // Error notification with custom title
 * showNotification('error', 'No se pudo conectar al servidor', {
 *   title: 'Error de conexión',
 *   duration: 0 // Don't auto-dismiss
 * });
 * 
 * // Info notification
 * showNotification('info', 'Revisa tu correo para continuar');
 */
export function showNotification(type, message, options = {}) {
    // Validate notification type
    if (!NOTIFICATION_TYPES[type]) {
        console.warn(`Invalid notification type: ${type}. Using 'info' instead.`);
        type = 'info';
    }

    // Get configuration
    const config = NOTIFICATION_TYPES[type];
    const {
        title = config.title,
        duration = config.duration,
        closable = true
    } = options;

    // Create notification container if it doesn't exist
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `toast ${type}`;
    
    // Create notification content
    notification.innerHTML = `
        <div class="toast-icon">${config.icon}</div>
        <div class="toast-content">
            <h4 class="toast-title">${title}</h4>
            <p class="toast-message">${message}</p>
        </div>
        ${closable ? '<button class="toast-close" aria-label="Cerrar notificación">&times;</button>' : ''}
        ${duration > 0 ? '<div class="toast-progress"></div>' : ''}
    `;

    // Add to container
    container.appendChild(notification);

    // Trigger show animation
    requestAnimationFrame(() => {
        notification.classList.add('show');
    });

    // Set up progress bar animation
    if (duration > 0) {
        const progressBar = notification.querySelector('.toast-progress');
        if (progressBar) {
            progressBar.style.transition = `width ${duration}ms linear`;
            progressBar.style.width = '100%';
        }
    }

    // Set up close functionality
    const closeButton = notification.querySelector('.toast-close');
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            hideNotification(notification);
        });
    }

    // Auto-dismiss if duration is set
    if (duration > 0) {
        setTimeout(() => {
            hideNotification(notification);
        }, duration);
    }

    return notification;
}

/**
 * Hides a notification with animation
 * 
 * @function hideNotification
 * @param {HTMLElement} notification - The notification element to hide
 * @returns {void}
 */
export function hideNotification(notification) {
    if (!notification || !notification.parentNode) return;

    notification.classList.add('hide');
    
    // Remove from DOM after animation
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 400);
}

/**
 * Clears all notifications
 * 
 * @function clearAllNotifications
 * @returns {void}
 */
export function clearAllNotifications() {
    const container = document.getElementById('toast-container');
    if (container) {
        container.innerHTML = '';
    }
}

/**
 * Convenience functions for common notification types
 */
export const notifications = {
    success: (message, options = {}) => showNotification('success', message, options),
    error: (message, options = {}) => showNotification('error', message, options),
    warning: (message, options = {}) => showNotification('warning', message, options),
    info: (message, options = {}) => showNotification('info', message, options)
};

/**
 * Specific notification functions for common app scenarios
 */
export const appNotifications = {
    /**
     * Shows success notification for password reset
     */
    passwordResetSuccess: () => {
        return showNotification('success', '¡Contraseña actualizada correctamente! Ya puedes iniciar sesión con tu nueva contraseña.', {
            title: 'Contraseña actualizada',
            duration: 5000
        });
    },

    /**
     * Shows error notification for password reset failure
     */
    passwordResetError: (message = 'No se pudo actualizar la contraseña. Inténtalo de nuevo.') => {
        return showNotification('error', message, {
            title: 'Error al actualizar',
            duration: 6000
        });
    },

    /**
     * Shows info notification for email sent
     */
    emailSent: () => {
        return showNotification('info', 'Revisa tu correo electrónico para continuar con el proceso de recuperación.', {
            title: 'Correo enviado',
            duration: 5000
        });
    },

    /**
     * Shows warning for invalid token
     */
    invalidToken: () => {
        return showNotification('warning', 'El enlace de recuperación es inválido o ha caducado. Solicita uno nuevo.', {
            title: 'Enlace inválido',
            duration: 0 // Don't auto-dismiss
        });
    }
};
