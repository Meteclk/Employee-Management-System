
import React, { createContext, useContext, useState, useEffect } from 'react';
import { HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { notificationApi, tokenManager } from './api';


const NotificationContext = createContext();

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotifications hook must be used within NotificationProvider');
    }
    return context;
};

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [connection, setConnection] = useState(null);

    const startSignalRConnection = async () => {
        const token = tokenManager.getToken();
        const currentUser = tokenManager.getUser();

        if (!token || !currentUser) {
            console.log('SignalR: Token veya kullanıcı bilgisi yok');
            return;
        }

        try {
            if (connection) {
                console.log('SignalR: Mevcut bağlantı var, yeniden başlatılmıyor');
                return;
            }
            const newConnection = new HubConnectionBuilder()
                .withUrl('http://localhost:5001/notificationHub', {
                    accessTokenFactory: () => token
                })
                .withAutomaticReconnect()
                .configureLogging(LogLevel.Information)
                .build();


            newConnection.onreconnecting(() => {
                console.log('SignalR yeniden bağlanıyor...');
            });

            newConnection.onreconnected(() => {
                console.log('SignalR yeniden bağlandı');

                loadNotifications();
            });

            newConnection.onclose(() => {
                console.log('SignalR bağlantısı kesildi');
            });


            newConnection.on('ReceiveNotification', (notification) => {
                const currentUser = tokenManager.getUser();
                if (!currentUser) return;


                if (notification.targetUsername && notification.targetUsername !== currentUser.username) {
                    return;
                }


                if (notification.type === 'leave_request' && currentUser.role !== 'Yönetici') {
                    return;
                }


                const notificationWithTime = { ...notification, createdAt: new Date().toISOString() };

                setNotifications(prev => [notificationWithTime, ...prev]);
                setUnreadCount(prev => prev + 1);


                if (Notification.permission === 'granted') {
                    new Notification(notification.title, {
                        body: notification.message,
                        icon: '/logo192.png',
                        tag: `notification-${notification.id}`
                    });
                }
            });

            newConnection.on('AllNotificationsMarkedAsRead', () => {
                console.log('Tüm bildirimler okundu olarak işaretlendi');
                setNotifications(prev =>
                    prev.map(n => ({ ...n, isRead: true }))
                );
                setUnreadCount(0);
            });

            await newConnection.start();
            setConnection(newConnection);

            console.log('SignalR bağlantısı başarılı:', currentUser.username);

        } catch (error) {
            console.error('SignalR bağlantı hatası:', error);
        }

    };


    const stopSignalRConnection = async () => {
        if (connection) {
            await connection.stop();
            setConnection(null);
            console.log('SignalR bağlantısı durduruldu');
        }
    };


    const loadNotifications = async () => {
        try {
            setLoading(true);
            const data = await notificationApi.getNotifications();
            setNotifications(data);


            const unread = data.filter(n => !n.isRead).length;
            setUnreadCount(unread);
        } catch (error) {
            console.error('Bildirimler yüklenirken hata:', error);
        } finally {
            setLoading(false);
        }
    };


    const markAsRead = async (notificationId) => {
        try {
            await notificationApi.markAsRead(notificationId);


            setNotifications(prev =>
                prev.map(n =>
                    n.id === notificationId
                        ? { ...n, isRead: true }
                        : n
                )
            );


            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (error) {
            console.error('Bildirim okundu olarak işaretlenirken hata:', error);
        }
    };

    const markAllAsRead = async () => {
        try {
            await notificationApi.markAllAsRead();


            setNotifications(prev =>
                prev.map(n => ({ ...n, isRead: true }))
            );

            setUnreadCount(0);
        } catch (error) {
            console.error('Tüm bildirimler okundu olarak işaretlenirken hata:', error);
        }
    };


    const deleteNotification = async (notificationId) => {
        try {
            await notificationApi.deleteNotification(notificationId);


            const notification = notifications.find(n => n.id === notificationId);
            setNotifications(prev => prev.filter(n => n.id !== notificationId));


            if (notification && !notification.isRead) {
                setUnreadCount(prev => Math.max(0, prev - 1));
            }
        } catch (error) {
            console.error('Bildirim silinirken hata:', error);
        }
    };


    useEffect(() => {
        const doBootstrap = async () => {
            const token = tokenManager.getToken();
            const currentUser = tokenManager.getUser();


            if ((!token || !currentUser) && connection) {
                await stopSignalRConnection();
                return;
            }


            if (token && currentUser && currentUser.username && !connection) {
                await loadNotifications();
                await startSignalRConnection();

                if (Notification.permission === 'default') {
                    Notification.requestPermission().then(permission => {
                        console.log('Browser notification izni:', permission);
                    });
                }
            }
        };


        doBootstrap();


        return () => {
            if (connection) {
                stopSignalRConnection();
            }
        };
    }, []);


    useEffect(() => {
        return () => {
            if (connection) {
                connection.stop();
            }
        };
    }, [connection]);

    const value = {
        notifications,
        unreadCount,
        loading,
        loadNotifications,
        markAsRead,
        markAllAsRead,
        deleteNotification
    };

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
};
