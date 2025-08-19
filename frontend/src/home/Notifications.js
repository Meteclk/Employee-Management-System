import React, { useState, useEffect, useRef, useMemo, useCallback, memo } from 'react';
import { useNotifications } from '../services/NotificationContext';

const Notifications = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const dropdownRef = useRef(null);
    const buttonRef = useRef(null);
    const dropdownId = 'notifications-menu';
    const {
        notifications,
        unreadCount,
        loading,
        markAsRead,
        markAllAsRead,
        deleteNotification
    } = useNotifications();


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [isOpen]);


    useEffect(() => {
        const handleEscapeKey = (event) => {
            if (event.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscapeKey);
        }

        return () => {
            document.removeEventListener('keydown', handleEscapeKey);
        };
    }, [isOpen]);


    useEffect(() => {
        if (!isOpen) setExpanded(false);
    }, [isOpen]);

    const handleNotificationClick = useCallback(async (notification) => {
        if (!notification.isRead) {
            await markAsRead(notification.id);
        }
    }, [markAsRead]);

    const handleMarkAllAsRead = useCallback(async () => {
        await markAllAsRead();
    }, [markAllAsRead]);

    const handleDeleteNotification = useCallback(async (e, notificationId) => {
        e.stopPropagation();
        await deleteNotification(notificationId);
    }, [deleteNotification]);

    const formatNotificationTime = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInMinutes = Math.floor((now - date) / (1000 * 60));

        if (diffInMinutes < 1) return 'Az önce';
        if (diffInMinutes < 60) return `${diffInMinutes} dakika önce`;

        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours} saat önce`;

        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `${diffInDays} gün önce`;

        return date.toLocaleDateString('tr-TR');
    };

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'leave_request': return '📝';
            case 'leave_approved': return '✅';
            case 'leave_rejected': return '❌';
            case 'reminder': return '⏰';
            case 'system': return '🔔';
            default: return '📢';
        }
    };


    const visibleNotifications = useMemo(() => (
        expanded ? notifications : notifications.slice(0, 20)
    ), [notifications, expanded]);

    return (
        <>
            <div className="notification-dropdown">
                <button
                    ref={buttonRef}
                    className={`notification-bell ${isOpen ? 'active' : ''}`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Bildirimler"
                    aria-expanded={isOpen}
                    aria-controls={dropdownId}
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="notification-icon"
                    >
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    {unreadCount > 0 && (
                        <span className="notification-badge">
                            {unreadCount > 99 ? '99+' : unreadCount}
                        </span>
                    )}
                </button>

                {isOpen && (
                    <div
                        ref={dropdownRef}
                        id={dropdownId}
                        className="notification-dropdown-content"
                        role="menu"
                        aria-labelledby={dropdownId}
                    >
                        <div className="notification-header">
                            <h3>Bildirimler</h3>
                            <div className="notification-header-actions">
                                {unreadCount > 0 && (
                                    <button
                                        className="mark-all-read-btn"
                                        onClick={handleMarkAllAsRead}
                                        disabled={loading}
                                        title="Tümünü okundu işaretle"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="20,6 9,17 4,12"></polyline>
                                        </svg>
                                    </button>
                                )}
                                <button
                                    className="close-dropdown-btn"
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Bildirimleri kapat"
                                    title="Kapat"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="18" y1="6" x2="6" y2="18"></line>
                                        <line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="notification-list">
                            {loading ? (
                                <div className="notification-loading">
                                    <div className="loading-spinner"></div>
                                    <span>Bildirimler yükleniyor...</span>
                                </div>
                            ) : notifications.length === 0 ? (
                                <div className="no-notifications">
                                    <span className="no-notifications-icon">📭</span>
                                    <p>Henüz bildiriminiz yok</p>
                                </div>
                            ) : (
                                visibleNotifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={`notification-item ${!notification.isRead ? 'unread' : ''}`}
                                        onClick={() => handleNotificationClick(notification)}
                                    >
                                        <div className="notification-icon">
                                            {getNotificationIcon(notification.type)}
                                        </div>

                                        <div className="notification-content">
                                            <div className="notification-title">
                                                {notification.title}
                                            </div>
                                            <div className="notification-message">
                                                {notification.message}
                                            </div>
                                            <div className="notification-time">
                                                {formatNotificationTime(notification.createdAt)}
                                            </div>
                                        </div>

                                        {!notification.isRead && (
                                            <div className="notification-unread-dot"></div>
                                        )}

                                        <button
                                            className="notification-delete"
                                            onClick={(e) => handleDeleteNotification(e, notification.id)}
                                            aria-label="Bildirimi sil"
                                            title="Sil"
                                        >
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                                <line x1="6" y1="6" x2="18" y2="18"></line>
                                            </svg>
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        {notifications.length > 0 && (
                            <div className="notification-footer">
                                {notifications.length > 20 && !expanded ? (
                                    <button
                                        className="view-all-btn"
                                        onClick={() => setExpanded(true)}
                                    >
                                        Daha fazlasını göster
                                    </button>
                                ) : (
                                    <button
                                        className="view-all-btn"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        Kapat
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>
    );
};

export default memo(Notifications);
