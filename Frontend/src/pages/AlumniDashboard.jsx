import React, { useState } from 'react';

const AlumniDashboard = ({ user, onLogout }) => {
    const [stats] = useState({
        postsCreated: 12,
        eventsRegistered: 5,
        donationsMade: 3,
        connectionsCount: 24
    });

    const [posts, setPosts] = useState([
        {
            id: 1,
            author: "Rajesh Kumar",
            content: "Just got promoted to Senior Software Engineer at Google! Grateful for the foundation our college provided.",
            timestamp: "2025-09-20 14:30",
            likes: 23,
            comments: 8,
            isLiked: false
        },
        {
            id: 2,
            author: "Priya Sharma",
            content: "Looking to hire 2 React developers at my startup. DM me if interested!",
            timestamp: "2025-09-19 10:15",
            likes: 15,
            comments: 12,
            isLiked: true
        }
    ]);

    const [events] = useState([
        {
            id: 1,
            title: "Annual Tech Conference 2025",
            date: "2025-10-15",
            location: "Main Auditorium",
            isRegistered: true,
            canFund: true,
            targetAmount: 50000,
            raisedAmount: 35000
        },
        {
            id: 2,
            title: "Alumni Networking Dinner",
            date: "2025-09-30",
            location: "Hotel Grand Plaza",
            isRegistered: false,
            canFund: true,
            targetAmount: 25000,
            raisedAmount: 18000
        },
        {
            id: 3,
            title: "Career Guidance Workshop",
            date: "2025-09-25",
            location: "Virtual Event",
            isRegistered: true,
            canFund: false,
            targetAmount: 0,
            raisedAmount: 0
        }
    ]);

    const [newPost, setNewPost] = useState('');
    const [showCreatePostModal, setShowCreatePostModal] = useState(false);
    const [showFundModal, setShowFundModal] = useState(false);
    const [selectedEventForFunding, setSelectedEventForFunding] = useState(null);
    const [fundingAmount, setFundingAmount] = useState('');

    const handleCreatePost = (e) => {
        e.preventDefault();
        const post = {
            id: posts.length + 1,
            author: user?.name || 'Alumni User',
            content: newPost,
            timestamp: new Date().toLocaleString(),
            likes: 0,
            comments: 0
        };
        setPosts([post, ...posts]);
        setNewPost('');
        setShowCreatePostModal(false);
    };

    const handleLikePost = (postId) => {
        setPosts(posts.map(post =>
            post.id === postId ? { ...post, likes: post.likes + 1 } : post
        ));
    };

    const handleFundEvent = (event) => {
        setSelectedEventForFunding(event);
        setShowFundModal(true);
    };

    const submitFunding = (e) => {
        e.preventDefault();
        // Here you would typically submit to an API
        alert(`Thank you for donating ₹${fundingAmount} to ${selectedEventForFunding.title}!`);
        setShowFundModal(false);
        setFundingAmount('');
        setSelectedEventForFunding(null);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
            {/* Header */}
            <div className="mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl lg:text-3xl font-bold mb-2">Welcome, {user?.name || 'Alumni'}</h1>
                        <p className="text-indigo-100">Stay connected with your alma mater</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button
                            className="px-6 py-2 bg-white text-indigo-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                            onClick={() => setShowCreatePostModal(true)}
                        >
                            Create Post
                        </button>
                        <button
                            className="px-6 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
                            onClick={onLogout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center">
                        <div className="text-3xl mr-4">📝</div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800">{stats.postsCreated}</h3>
                            <p className="text-gray-600">Posts Created</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center">
                        <div className="text-3xl mr-4">🎉</div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800">{stats.eventsRegistered}</h3>
                            <p className="text-gray-600">Events Registered</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center">
                        <div className="text-3xl mr-4">💰</div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800">{stats.donationsMade}</h3>
                            <p className="text-gray-600">Donations Made</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center">
                        <div className="text-3xl mr-4">🤝</div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800">{stats.connectionsCount}</h3>
                            <p className="text-gray-600">Connections</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Community Feed */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-800">Community Feed</h2>
                        <button
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                            onClick={() => setShowCreatePostModal(true)}
                        >
                            Share Update
                        </button>
                    </div>
                    <div className="space-y-6">
                        {posts.map(post => (
                            <div key={post.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                        {post.author.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <h4 className="font-semibold text-gray-800">{post.author}</h4>
                                            <span className="text-sm text-gray-400">• {post.timestamp}</span>
                                        </div>
                                        <div className="mb-4">
                                            <p className="text-gray-700">{post.content}</p>
                                        </div>
                                        <div className="flex items-center space-x-6 text-sm">
                                            <button
                                                className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
                                                onClick={() => handleLikePost(post.id)}
                                            >
                                                <span>👍</span>
                                                <span>{post.likes}</span>
                                            </button>
                                            <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                                                <span>💬</span>
                                                <span>{post.comments}</span>
                                            </button>
                                            <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                                                <span>📤</span>
                                                <span>Share</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Events Section */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-800">Upcoming Events</h2>
                    </div>
                    <div className="space-y-4">
                        {events.map(event => (
                            <div key={event.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="font-semibold text-gray-800">{event.title}</h3>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${event.isRegistered
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-gray-100 text-gray-600'
                                        }`}>
                                        {event.isRegistered ? 'Registered' : 'Not Registered'}
                                    </span>
                                </div>
                                <div className="space-y-2 mb-4">
                                    <p className="text-sm text-gray-600"><strong>Date:</strong> {event.date}</p>
                                    <p className="text-sm text-gray-600"><strong>Location:</strong> {event.location}</p>
                                    {event.canFund && (
                                        <div className="mt-3">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-sm text-gray-600">Funding Progress</span>
                                                <span className="text-sm font-medium text-gray-800">
                                                    ₹{event.raisedAmount.toLocaleString()} / ₹{event.targetAmount.toLocaleString()}
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                                    style={{
                                                        width: `${(event.raisedAmount / event.targetAmount) * 100}%`
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    {!event.isRegistered && (
                                        <button className="px-3 py-1 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
                                            Register
                                        </button>
                                    )}
                                    {event.canFund && (
                                        <button
                                            className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                                            onClick={() => handleFundEvent(event)}
                                        >
                                            Fund Event
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Profile Summary */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-800">Profile Summary</h2>
                        <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                            Edit Profile
                        </button>
                    </div>
                    <div className="text-center">
                        <div className="w-24 h-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                            {(user?.name || 'Alumni').charAt(0).toUpperCase()}
                        </div>
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold text-gray-800">{user?.name || 'Alumni User'}</h3>
                            <div className="space-y-2 text-sm text-gray-600">
                                <p><strong>Batch:</strong> {user?.graduationYear || '2020'}</p>
                                <p><strong>Degree:</strong> {user?.degree || 'Computer Science'}</p>
                                <p><strong>Current Company:</strong> {user?.currentCompany || 'Tech Corp'}</p>
                                <p><strong>Designation:</strong> {user?.designation || 'Software Engineer'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Create Post Modal */}
            {showCreatePostModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowCreatePostModal(false)}>
                    <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-800">Create New Post</h2>
                            <button
                                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                                onClick={() => setShowCreatePostModal(false)}
                            >
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleCreatePost} className="p-6">
                            <textarea
                                className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                placeholder="What's on your mind? Share an update, achievement, or opportunity..."
                                value={newPost}
                                onChange={(e) => setNewPost(e.target.value)}
                                rows="4"
                                required
                            />
                            <div className="flex gap-3 mt-6">
                                <button
                                    type="button"
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                    onClick={() => setShowCreatePostModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                                >
                                    Share Post
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Fund Event Modal */}
            {showFundModal && selectedEventForFunding && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowFundModal(false)}>
                    <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-800">Fund Event</h2>
                            <button
                                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                                onClick={() => setShowFundModal(false)}
                            >
                                ×
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="mb-6">
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">{selectedEventForFunding.title}</h3>
                                <p className="text-gray-600 mb-4">Help us make this event successful by contributing to its funding.</p>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-600">Progress</span>
                                        <span className="font-medium text-gray-800">
                                            ₹{selectedEventForFunding.raisedAmount.toLocaleString()} / ₹{selectedEventForFunding.targetAmount.toLocaleString()} raised
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3">
                                        <div
                                            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                                            style={{
                                                width: `${(selectedEventForFunding.raisedAmount / selectedEventForFunding.targetAmount) * 100}%`
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                            <form onSubmit={submitFunding} className="space-y-4">
                                <input
                                    type="number"
                                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    placeholder="Enter amount (₹)"
                                    value={fundingAmount}
                                    onChange={(e) => setFundingAmount(e.target.value)}
                                    min="100"
                                    required
                                />
                                <div className="space-y-2">
                                    <span className="text-sm text-gray-600">Quick amounts:</span>
                                    <div className="grid grid-cols-2 gap-2">
                                        <button
                                            type="button"
                                            className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                                            onClick={() => setFundingAmount('1000')}
                                        >
                                            ₹1,000
                                        </button>
                                        <button
                                            type="button"
                                            className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                                            onClick={() => setFundingAmount('2500')}
                                        >
                                            ₹2,500
                                        </button>
                                        <button
                                            type="button"
                                            className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                                            onClick={() => setFundingAmount('5000')}
                                        >
                                            ₹5,000
                                        </button>
                                        <button
                                            type="button"
                                            className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                                            onClick={() => setFundingAmount('10000')}
                                        >
                                            ₹10,000
                                        </button>
                                    </div>
                                </div>
                                <div className="flex gap-3 mt-6">
                                    <button
                                        type="button"
                                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                        onClick={() => setShowFundModal(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                                    >
                                        Donate ₹{fundingAmount}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AlumniDashboard;