import React, { useState } from 'react';

// Icon components for better image handling
const icons = {
    users: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
    ),
    graduation: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
    ),
    students: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
    ),
    events: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
    ),
    calendar: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
    money: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
    ),
    pending: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
    reports: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
    ),
    donations: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
    ),
    directory: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
    ),
    settings: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    )
};

const AdminDashboard = ({ user, onLogout }) => {
    // Admin statistics
    const [stats] = useState({
        totalUsers: 1250,
        totalAlumni: 850,
        activeStudents: 400,
        totalEvents: 45,
        upcomingEvents: 12,
        totalDonations: 125000,
        pendingApprovals: 8
    });

    // Recent events data
    const [events] = useState([
        {
            id: 1,
            title: "Annual Tech Conference 2025",
            date: "2025-10-15",
            status: "upcoming",
            registrations: 125,
            maxCapacity: 200,
            venue: "Main Auditorium"
        },
        {
            id: 2,
            title: "Alumni Meetup Mumbai",
            date: "2025-09-30",
            status: "ongoing",
            registrations: 85,
            maxCapacity: 100,
            venue: "Virtual Event"
        },
        {
            id: 3,
            title: "Career Guidance Workshop",
            date: "2025-11-05",
            status: "planned",
            registrations: 45,
            maxCapacity: 150,
            venue: "Conference Hall B"
        }
    ]);

    // Recent users data
    const [recentUsers] = useState([
        {
            id: 1,
            name: "Rahul Sharma",
            email: "rahul.sharma@email.com",
            type: "Alumni",
            joinDate: "2025-09-20",
            status: "active"
        },
        {
            id: 2,
            name: "Priya Patel",
            email: "priya.patel@email.com",
            type: "Student",
            joinDate: "2025-09-19",
            status: "pending"
        },
        {
            id: 3,
            name: "Amit Kumar",
            email: "amit.kumar@email.com",
            type: "Alumni",
            joinDate: "2025-09-18",
            status: "active"
        }
    ]);

    // Recent donations data
    const [recentDonations] = useState([
        {
            id: 1,
            donor: "Rajesh Gupta",
            amount: 5000,
            purpose: "Tech Conference 2025",
            date: "2025-09-22",
            status: "completed"
        },
        {
            id: 2,
            donor: "Sneha Reddy",
            amount: 2500,
            purpose: "Student Scholarship",
            date: "2025-09-21",
            status: "pending"
        },
        {
            id: 3,
            donor: "Vikash Singh",
            amount: 10000,
            purpose: "Infrastructure Development",
            date: "2025-09-20",
            status: "completed"
        }
    ]);

    // Modal states
    const [showCreateEventModal, setShowCreateEventModal] = useState(false);
    const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);

    // Form states
    const [newEvent, setNewEvent] = useState({
        title: '',
        date: '',
        venue: '',
        description: '',
        maxCapacity: ''
    });

    const [announcement, setAnnouncement] = useState({
        title: '',
        message: '',
        targetAudience: 'all'
    });

    // Event handlers
    const handleCreateEvent = (e) => {
        e.preventDefault();
        alert(`Event "${newEvent.title}" created successfully!`);
        setShowCreateEventModal(false);
        setNewEvent({ title: '', date: '', venue: '', description: '', maxCapacity: '' });
    };

    const handleSendAnnouncement = (e) => {
        e.preventDefault();
        alert(`Announcement "${announcement.title}" sent to ${announcement.targetAudience}!`);
        setShowAnnouncementModal(false);
        setAnnouncement({ title: '', message: '', targetAudience: 'all' });
    };

    const handleApproveUser = (userId) => {
        alert(`User ${userId} approved successfully!`);
    };

    const handleRejectUser = (userId) => {
        alert(`User ${userId} rejected!`);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
            case 'completed':
            case 'upcoming':
                return 'bg-green-100 text-green-800';
            case 'pending':
            case 'ongoing':
                return 'bg-yellow-100 text-yellow-800';
            case 'planned':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-3 md:p-4 lg:p-6">
            {/* Enhanced Header */}
            <div className="mb-6 md:mb-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl md:rounded-2xl p-4 md:p-6 text-white shadow-xl">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center space-x-4">
                        <div className="hidden sm:flex w-12 h-12 bg-white bg-opacity-20 rounded-xl items-center justify-center">
                            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2">Admin Dashboard</h1>
                            <p className="text-blue-100 text-sm md:text-base">Welcome back, {user?.name || 'Administrator'}</p>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                        <button
                            className="px-4 md:px-6 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-all duration-200 hover:scale-105 text-sm md:text-base"
                            onClick={() => setShowCreateEventModal(true)}
                        >
                            Create Event
                        </button>
                        <button
                            className="px-4 md:px-6 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all duration-200 hover:scale-105 text-sm md:text-base"
                            onClick={() => setShowAnnouncementModal(true)}
                        >
                            Send Announcement
                        </button>
                        <button
                            className="px-4 md:px-6 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-all duration-200 hover:scale-105 text-sm md:text-base"
                            onClick={onLogout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            {/* Statistics Grid - Enhanced Responsive Design */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 mb-8">
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md border-l-4 border-blue-500 hover:shadow-xl hover:scale-105 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="text-blue-600 mr-3 md:mr-4 p-2 bg-blue-50 rounded-lg">
                            {icons.users}
                        </div>
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-800">{stats.totalUsers.toLocaleString()}</h3>
                            <p className="text-sm md:text-base text-gray-600">Total Users</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md border-l-4 border-green-500 hover:shadow-xl hover:scale-105 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="text-green-600 mr-3 md:mr-4 p-2 bg-green-50 rounded-lg">
                            {icons.graduation}
                        </div>
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-800">{stats.totalAlumni.toLocaleString()}</h3>
                            <p className="text-sm md:text-base text-gray-600">Alumni</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md border-l-4 border-orange-500 hover:shadow-xl hover:scale-105 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="text-orange-600 mr-3 md:mr-4 p-2 bg-orange-50 rounded-lg">
                            {icons.students}
                        </div>
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-800">{stats.activeStudents.toLocaleString()}</h3>
                            <p className="text-sm md:text-base text-gray-600">Active Students</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md border-l-4 border-purple-500 hover:shadow-xl hover:scale-105 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="text-purple-600 mr-3 md:mr-4 p-2 bg-purple-50 rounded-lg">
                            {icons.events}
                        </div>
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-800">{stats.totalEvents.toLocaleString()}</h3>
                            <p className="text-sm md:text-base text-gray-600">Total Events</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Secondary Statistics - Enhanced */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md border-l-4 border-indigo-500 hover:shadow-xl hover:scale-105 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="text-indigo-600 mr-3 md:mr-4 p-2 bg-indigo-50 rounded-lg">
                            {icons.calendar}
                        </div>
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-800">{stats.upcomingEvents}</h3>
                            <p className="text-sm md:text-base text-gray-600">Upcoming Events</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md border-l-4 border-yellow-500 hover:shadow-xl hover:scale-105 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="text-yellow-600 mr-3 md:mr-4 p-2 bg-yellow-50 rounded-lg">
                            {icons.money}
                        </div>
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-800">₹{stats.totalDonations.toLocaleString()}</h3>
                            <p className="text-sm md:text-base text-gray-600">Total Donations</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-md border-l-4 border-red-500 hover:shadow-xl hover:scale-105 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="text-red-600 mr-3 md:mr-4 p-2 bg-red-50 rounded-lg">
                            {icons.pending}
                        </div>
                        <div>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-800">{stats.pendingApprovals}</h3>
                            <p className="text-sm md:text-base text-gray-600">Pending Approvals</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid - Enhanced Responsive Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
                {/* Events Management */}
                <div className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                        <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-3 sm:mb-0">Event Management</h2>
                        <button
                            className="px-3 md:px-4 py-2 bg-blue-600 text-white text-sm md:text-base rounded-lg hover:bg-blue-700 transition-colors w-full sm:w-auto"
                            onClick={() => setShowCreateEventModal(true)}
                        >
                            Add Event
                        </button>
                    </div>
                    <div className="space-y-4">
                        {events.map(event => (
                            <div key={event.id} className="border border-gray-200 rounded-lg p-3 md:p-4 hover:shadow-md hover:border-blue-300 transition-all duration-200">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                                    <h3 className="font-semibold text-gray-800 text-sm md:text-base mb-2 sm:mb-0">{event.title}</h3>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full self-start ${getStatusColor(event.status)}`}>
                                        {event.status}
                                    </span>
                                </div>
                                <div className="space-y-1 text-xs md:text-sm text-gray-600 mb-3">
                                    <p><strong>Date:</strong> {event.date}</p>
                                    <p><strong>Venue:</strong> {event.venue}</p>
                                    <div className="flex items-center justify-between">
                                        <p><strong>Registrations:</strong> {event.registrations}/{event.maxCapacity}</p>
                                        <div className="w-20 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full"
                                                style={{ width: `${(event.registrations / event.maxCapacity) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-2">
                                    <button className="px-3 py-1 bg-green-600 text-white text-xs md:text-sm rounded-lg hover:bg-green-700 transition-colors">
                                        View Details
                                    </button>
                                    <button className="px-3 py-1 bg-gray-600 text-white text-xs md:text-sm rounded-lg hover:bg-gray-700 transition-colors">
                                        Edit
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* User Management */}
                <div className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                        <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-3 sm:mb-0">Recent Users</h2>
                        <button className="px-3 md:px-4 py-2 bg-gray-600 text-white text-sm md:text-base rounded-lg hover:bg-gray-700 transition-colors w-full sm:w-auto">
                            View All
                        </button>
                    </div>
                    <div className="space-y-4">
                        {recentUsers.map(user => (
                            <div key={user.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h3 className="font-semibold text-gray-800">{user.name}</h3>
                                        <p className="text-sm text-gray-600">{user.email}</p>
                                        <p className="text-sm text-gray-500">{user.type} • Joined {user.joinDate}</p>
                                    </div>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(user.status)}`}>
                                        {user.status}
                                    </span>
                                </div>
                                {user.status === 'pending' && (
                                    <div className="mt-3 flex gap-2">
                                        <button
                                            className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                                            onClick={() => handleApproveUser(user.id)}
                                        >
                                            Approve
                                        </button>
                                        <button
                                            className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
                                            onClick={() => handleRejectUser(user.id)}
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Donations Tracking */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-800">Recent Donations</h2>
                        <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                            View All
                        </button>
                    </div>
                    <div className="space-y-4">
                        {recentDonations.map(donation => (
                            <div key={donation.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h3 className="font-semibold text-gray-800">{donation.donor}</h3>
                                        <p className="text-lg font-bold text-green-600">₹{donation.amount.toLocaleString()}</p>
                                        <p className="text-sm text-gray-600">For: {donation.purpose}</p>
                                        <p className="text-sm text-gray-500">Date: {donation.date}</p>
                                    </div>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(donation.status)}`}>
                                        {donation.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions - Enhanced */}
                <div className="bg-white rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow">
                    <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4 md:mb-6">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                        <button className="p-3 md:p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 hover:scale-105 transition-all duration-200 text-center group">
                            <div className="text-blue-600 mb-2 group-hover:scale-110 transition-transform">
                                {icons.reports}
                            </div>
                            <p className="font-medium text-xs md:text-sm">Generate Reports</p>
                        </button>
                        <button className="p-3 md:p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 hover:scale-105 transition-all duration-200 text-center group">
                            <div className="text-green-600 mb-2 group-hover:scale-110 transition-transform">
                                {icons.donations}
                            </div>
                            <p className="font-medium text-xs md:text-sm">Manage Donations</p>
                        </button>
                        <button className="p-3 md:p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 hover:scale-105 transition-all duration-200 text-center group">
                            <div className="text-purple-600 mb-2 group-hover:scale-110 transition-transform">
                                {icons.directory}
                            </div>
                            <p className="font-medium text-xs md:text-sm">Alumni Directory</p>
                        </button>
                        <button className="p-3 md:p-4 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 hover:scale-105 transition-all duration-200 text-center group">
                            <div className="text-orange-600 mb-2 group-hover:scale-110 transition-transform">
                                {icons.settings}
                            </div>
                            <p className="font-medium text-xs md:text-sm">System Settings</p>
                        </button>
                    </div>
                </div>
            </div>

            {/* Create Event Modal */}
            {showCreateEventModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowCreateEventModal(false)}>
                    <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-800">Create New Event</h2>
                            <button
                                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                                onClick={() => setShowCreateEventModal(false)}
                            >
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleCreateEvent} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
                                <input
                                    type="text"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Enter event title"
                                    value={newEvent.title}
                                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                                <input
                                    type="date"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={newEvent.date}
                                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
                                <input
                                    type="text"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Enter venue"
                                    value={newEvent.venue}
                                    onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Max Capacity</label>
                                <input
                                    type="number"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Enter maximum capacity"
                                    value={newEvent.maxCapacity}
                                    onChange={(e) => setNewEvent({ ...newEvent, maxCapacity: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                <textarea
                                    className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Enter event description"
                                    value={newEvent.description}
                                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                                    rows="3"
                                    required
                                />
                            </div>
                            <div className="flex gap-3 mt-6">
                                <button
                                    type="button"
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                    onClick={() => setShowCreateEventModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Create Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Send Announcement Modal */}
            {showAnnouncementModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowAnnouncementModal(false)}>
                    <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-800">Send Announcement</h2>
                            <button
                                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                                onClick={() => setShowAnnouncementModal(false)}
                            >
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleSendAnnouncement} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Title</label>
                                <input
                                    type="text"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter announcement title"
                                    value={announcement.title}
                                    onChange={(e) => setAnnouncement({ ...announcement, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
                                <select
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    value={announcement.targetAudience}
                                    onChange={(e) => setAnnouncement({ ...announcement, targetAudience: e.target.value })}
                                >
                                    <option value="all">All Users</option>
                                    <option value="alumni">Alumni Only</option>
                                    <option value="students">Students Only</option>
                                    <option value="staff">Staff Only</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea
                                    className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Enter your announcement message"
                                    value={announcement.message}
                                    onChange={(e) => setAnnouncement({ ...announcement, message: e.target.value })}
                                    rows="4"
                                    required
                                />
                            </div>
                            <div className="flex gap-3 mt-6">
                                <button
                                    type="button"
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                    onClick={() => setShowAnnouncementModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                >
                                    Send Announcement
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
