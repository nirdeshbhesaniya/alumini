import React, { useState, useRef, useEffect } from 'react';

// Mock notifications data based on user role
const mockNotifications = {
    admin: [
        {
            id: 1,
            type: 'approval',
            title: 'New Alumni Registration',
            message: 'Sarah Johnson (Class of 2020) has requested to join the network.',
            timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
            read: false
        },
        {
            id: 2,
            type: 'event',
            title: 'Event Fully Funded',
            message: 'Tech Career Fair 2025 has reached 100% funding goal!',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            read: false
        },
        {
            id: 3,
            type: 'donation',
            title: 'New Donation Received',
            message: 'Michael Chen donated ₹25,000 for the scholarship fund.',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            read: true
        },
        {
            id: 4,
            type: 'event',
            title: 'Event Registration Deadline',
            message: 'Alumni Gala 2025 registration closes in 3 days.',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
            read: true
        }
    ],
    alumni: [
        {
            id: 1,
            type: 'connection',
            title: 'New Connection Request',
            message: 'Priya Sharma (Current Student) wants to connect with you.',
            timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
            read: false
        },
        {
            id: 2,
            type: 'event',
            title: 'Event Reminder',
            message: 'Tech Networking Meetup is tomorrow at 6 PM.',
            timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
            read: false
        },
        {
            id: 3,
            type: 'event',
            title: 'Event Successfully Funded',
            message: 'Your ₹5,000 contribution helped fund the Career Workshop!',
            timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
            read: true
        },
        {
            id: 4,
            type: 'approval',
            title: 'Post Approved',
            message: 'Your job posting for Software Engineer has been approved.',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            read: true
        }
    ],
    student: [
        {
            id: 1,
            type: 'connection',
            title: 'Connection Accepted',
            message: 'Rahul Kumar (Class of 2019) accepted your connection request!',
            timestamp: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
            read: false
        },
        {
            id: 2,
            type: 'event',
            title: 'New Event Available',
            message: 'Resume Building Workshop - Register now for free!',
            timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
            read: false
        },
        {
            id: 3,
            type: 'event',
            title: 'Event Registration Confirmed',
            message: 'You\'re registered for Mock Interview Session on Dec 15.',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            read: true
        },
        {
            id: 4,
            type: 'connection',
            title: 'Alumni Response',
            message: 'Anita Desai shared career advice on your query.',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
            read: true
        }
    ]
};

// Bell Icon Component
const BellIcon = ({ hasUnread = false, count = 0 }) => (
    <div className="relative">
        <svg className="w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.73 21a2 2 0 01-3.46 0M8 7a4 4 0 118 0c0 4.1-1.28 7-3 7S8 11.1 8 7z" />
        </svg>
        {hasUnread && (
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-semibold">{count > 9 ? '9+' : count}</span>
            </div>
        )}
    </div>
);

// Individual Notification Item Component
const NotificationItem = ({ notification, onMarkAsRead, onDismiss }) => {
    const getIcon = (type) => {
        switch (type) {
            case 'event':
                return (
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                    </div>
                );
            case 'connection':
                return (
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                        </svg>
                    </div>
                );
            case 'approval':
                return (
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                    </div>
                );
            case 'donation':
                return (
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                    </div>
                );
            default:
                return (
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                    </div>
                );
        }
    };

    const getTimeAgo = (timestamp) => {
        const now = new Date();
        const notificationTime = new Date(timestamp);
        const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));

        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours}h ago`;

        const diffInDays = Math.floor(diffInHours / 24);
        return `${diffInDays}d ago`;
    };

    return (
        <div className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${!notification.read ? 'bg-blue-50' : ''}`}>
            <div className="flex items-start space-x-3">
                {getIcon(notification.type)}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-gray-900 truncate">{notification.title}</h4>
                        {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                        )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{notification.message}</p>
                    <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500">{getTimeAgo(notification.timestamp)}</span>
                        <div className="flex space-x-2">
                            {!notification.read && (
                                <button
                                    onClick={() => onMarkAsRead(notification.id)}
                                    className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                                >
                                    Mark as read
                                </button>
                            )}
                            <button
                                onClick={() => onDismiss(notification.id)}
                                className="text-xs text-gray-500 hover:text-gray-700"
                            >
                                Dismiss
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Main NotificationDropdown Component
const NotificationDropdown = ({ userRole = 'student' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const dropdownRef = useRef(null);

    // Initialize notifications based on user role
    useEffect(() => {
        setNotifications(mockNotifications[userRole] || mockNotifications.student);
    }, [userRole]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleMarkAsRead = (notificationId) => {
        setNotifications(prev =>
            prev.map(notification =>
                notification.id === notificationId
                    ? { ...notification, read: true }
                    : notification
            )
        );
    };

    const handleDismiss = (notificationId) => {
        setNotifications(prev =>
            prev.filter(notification => notification.id !== notificationId)
        );
    };

    const handleMarkAllAsRead = () => {
        setNotifications(prev =>
            prev.map(notification => ({ ...notification, read: true }))
        );
    };

    const handleClearAll = () => {
        setNotifications([]);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Bell Icon Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Notifications"
            >
                <BellIcon hasUnread={unreadCount > 0} count={unreadCount} />
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50 max-h-96 overflow-hidden">
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
                            {unreadCount > 0 && (
                                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                                    {unreadCount} new
                                </span>
                            )}
                        </div>
                        {notifications.length > 0 && (
                            <div className="flex space-x-4 mt-2">
                                {unreadCount > 0 && (
                                    <button
                                        onClick={handleMarkAllAsRead}
                                        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                                    >
                                        Mark all as read
                                    </button>
                                )}
                                <button
                                    onClick={handleClearAll}
                                    className="text-sm text-gray-600 hover:text-gray-800"
                                >
                                    Clear all
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Notifications List */}
                    <div className="max-h-64 overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="p-8 text-center">
                                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8V4a1 1 0 00-1-1H7a1 1 0 00-1 1v1m7 0V4" />
                                </svg>
                                <p className="text-gray-600 text-sm">No notifications yet</p>
                                <p className="text-gray-500 text-xs mt-1">We'll notify you when something happens!</p>
                            </div>
                        ) : (
                            notifications.map((notification) => (
                                <NotificationItem
                                    key={notification.id}
                                    notification={notification}
                                    onMarkAsRead={handleMarkAsRead}
                                    onDismiss={handleDismiss}
                                />
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {notifications.length > 0 && (
                        <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-medium"
                            >
                                View All Notifications
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default NotificationDropdown;