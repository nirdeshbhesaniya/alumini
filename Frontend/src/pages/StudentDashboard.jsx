import React, { useState } from 'react';

const StudentDashboard = ({ user, onLogout }) => {
    const [stats] = useState({
        alumniConnected: 8,
        eventsRegistered: 4,
        mentorshipsActive: 2,
        jobApplications: 3
    });

    const [alumniList] = useState([
        {
            id: 1,
            name: "Rajesh Kumar",
            batch: "2018",
            company: "Google",
            designation: "Senior Software Engineer",
            location: "Bangalore",
            skills: ["React", "Node.js", "Python"],
            willingToMentor: true,
            isConnected: false
        },
        {
            id: 2,
            name: "Priya Sharma",
            batch: "2019",
            company: "Microsoft",
            designation: "Product Manager",
            location: "Hyderabad",
            skills: ["Product Management", "Analytics", "Strategy"],
            willingToMentor: true,
            isConnected: true
        },
        {
            id: 3,
            name: "Amit Patel",
            batch: "2017",
            company: "Amazon",
            designation: "Data Scientist",
            location: "Mumbai",
            skills: ["Machine Learning", "Python", "AWS"],
            willingToMentor: true,
            isConnected: false
        },
        {
            id: 4,
            name: "Sneha Gupta",
            batch: "2020",
            company: "Flipkart",
            designation: "Software Engineer",
            location: "Bangalore",
            skills: ["Java", "Spring Boot", "Microservices"],
            willingToMentor: false,
            isConnected: true
        }
    ]);

    const [events] = useState([
        {
            id: 1,
            title: "Annual Tech Conference 2025",
            date: "2025-10-15",
            location: "Main Auditorium",
            isRegistered: true,
            description: "Join us for our biggest tech conference featuring industry leaders",
            speaker: "Alumni & Industry Experts"
        },
        {
            id: 2,
            title: "Career Guidance Workshop",
            date: "2025-09-25",
            location: "Virtual Event",
            isRegistered: false,
            description: "Workshop on career development and industry insights",
            speaker: "HR Professionals"
        },
        {
            id: 3,
            title: "Internship Fair 2025",
            date: "2025-11-05",
            location: "College Campus",
            isRegistered: true,
            description: "Meet potential employers and explore internship opportunities",
            speaker: "Various Companies"
        }
    ]);

    const [jobOpportunities] = useState([
        {
            id: 1,
            company: "Tech Solutions Inc.",
            position: "Frontend Developer Intern",
            location: "Remote",
            type: "Internship",
            postedBy: "Rajesh Kumar",
            deadline: "2025-10-30"
        },
        {
            id: 2,
            company: "StartupXYZ",
            position: "Full Stack Developer",
            location: "Pune",
            type: "Full-time",
            postedBy: "Priya Sharma",
            deadline: "2025-11-15"
        },
        {
            id: 3,
            company: "Data Analytics Corp",
            position: "Data Science Intern",
            location: "Mumbai",
            type: "Internship",
            postedBy: "Amit Patel",
            deadline: "2025-10-20"
        }
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterCompany, setFilterCompany] = useState('');
    const [filterBatch, setFilterBatch] = useState('');

    const [showConnectModal, setShowConnectModal] = useState(false);
    const [selectedAlumnus, setSelectedAlumnus] = useState(null);
    const [connectMessage, setConnectMessage] = useState('');

    const filteredAlumni = alumniList.filter(alumnus => {
        return (
            alumnus.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            (filterCompany === '' || alumnus.company.toLowerCase().includes(filterCompany.toLowerCase())) &&
            (filterBatch === '' || alumnus.batch === filterBatch)
        );
    });

    const handleConnectRequest = (alumnus) => {
        setSelectedAlumnus(alumnus);
        setShowConnectModal(true);
    };

    const submitConnectRequest = (e) => {
        e.preventDefault();
        alert(`Connection request sent to ${selectedAlumnus.name}!`);
        setShowConnectModal(false);
        setConnectMessage('');
        setSelectedAlumnus(null);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
            {/* Header */}
            <div className="mb-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-6 text-white shadow-lg">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl lg:text-3xl font-bold mb-2">Welcome, {user?.name || 'Student'}</h1>
                        <p className="text-green-100">Connect with alumni and explore opportunities</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button className="px-6 py-2 bg-white text-green-600 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                            Edit Profile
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
                        <div className="text-3xl mr-4">🤝</div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800">{stats.alumniConnected}</h3>
                            <p className="text-gray-600">Alumni Connected</p>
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
                        <div className="text-3xl mr-4">👨‍🏫</div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800">{stats.mentorshipsActive}</h3>
                            <p className="text-gray-600">Active Mentorships</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500 hover:shadow-lg transition-shadow">
                    <div className="flex items-center">
                        <div className="text-3xl mr-4">📋</div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800">{stats.jobApplications}</h3>
                            <p className="text-gray-600">Job Applications</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Alumni Hubion Section */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Connect with Alumni</h2>

                        {/* Search and Filter */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <input
                                type="text"
                                placeholder="Search alumni by name..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <input
                                type="text"
                                placeholder="Filter by company..."
                                value={filterCompany}
                                onChange={(e) => setFilterCompany(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <select
                                value={filterBatch}
                                onChange={(e) => setFilterBatch(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                                <option value="">All Batches</option>
                                <option value="2017">2017</option>
                                <option value="2018">2018</option>
                                <option value="2019">2019</option>
                                <option value="2020">2020</option>
                            </select>
                        </div>
                    </div>

                    {/* Alumni Cards */}
                    <div className="space-y-4">
                        {filteredAlumni.map(alumnus => (
                            <div key={alumnus.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                                <div className="flex items-start space-x-4 mb-4">
                                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                        {alumnus.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-semibold text-gray-800">{alumnus.name}</h3>
                                        <p className="text-sm text-gray-600 mb-1">Batch of {alumnus.batch}</p>
                                        <p className="text-sm text-gray-700 mb-1">{alumnus.designation} at {alumnus.company}</p>
                                        <p className="text-sm text-gray-600">📍 {alumnus.location}</p>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <h4 className="text-sm font-medium text-gray-700 mb-2">Skills:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {alumnus.skills.map((skill, index) => (
                                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    {alumnus.willingToMentor && (
                                        <span className="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                                            🎯 Available for Mentoring
                                        </span>
                                    )}
                                    <div className="flex gap-2">
                                        {alumnus.isConnected ? (
                                            <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium cursor-not-allowed" disabled>
                                                ✅ Connected
                                            </button>
                                        ) : (
                                            <button
                                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                                onClick={() => handleConnectRequest(alumnus)}
                                            >
                                                Connect
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Events & Opportunities Combined */}
                <div className="space-y-8">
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
                                            : 'bg-blue-100 text-blue-800'
                                            }`}>
                                            {event.isRegistered ? 'Registered' : 'Register Now'}
                                        </span>
                                    </div>
                                    <div className="space-y-2 mb-4 text-sm text-gray-600">
                                        <p><strong>Date:</strong> {event.date}</p>
                                        <p><strong>Location:</strong> {event.location}</p>
                                        <p><strong>Speaker:</strong> {event.speaker}</p>
                                        <p className="text-gray-700">{event.description}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        {!event.isRegistered && (
                                            <button className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors">
                                                Register
                                            </button>
                                        )}
                                        <button className="px-3 py-1 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Job Opportunities Section */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Job & Internship Opportunities</h2>
                        </div>
                        <div className="space-y-4">
                            {jobOpportunities.map(job => (
                                <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="font-semibold text-gray-800">{job.position}</h3>
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${job.type.toLowerCase() === 'internship'
                                            ? 'bg-purple-100 text-purple-800'
                                            : 'bg-blue-100 text-blue-800'
                                            }`}>
                                            {job.type}
                                        </span>
                                    </div>
                                    <div className="space-y-2 mb-4 text-sm text-gray-600">
                                        <p><strong>Company:</strong> {job.company}</p>
                                        <p><strong>Location:</strong> {job.location}</p>
                                        <p><strong>Posted by:</strong> {job.postedBy}</p>
                                        <p><strong>Application Deadline:</strong> {job.deadline}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors">
                                            Apply Now
                                        </button>
                                        <button className="px-3 py-1 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Connect Request Modal */}
            {showConnectModal && selectedAlumnus && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowConnectModal(false)}>
                    <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-800">Connect with {selectedAlumnus.name}</h2>
                            <button
                                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                                onClick={() => setShowConnectModal(false)}
                            >
                                ×
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center space-x-4 mb-6 p-4 bg-gray-50 rounded-lg">
                                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                    {selectedAlumnus.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">{selectedAlumnus.name}</h3>
                                    <p className="text-gray-600">{selectedAlumnus.designation} at {selectedAlumnus.company}</p>
                                    <p className="text-sm text-gray-500">Batch of {selectedAlumnus.batch}</p>
                                </div>
                            </div>
                            <form onSubmit={submitConnectRequest} className="space-y-4">
                                <textarea
                                    className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Write a personalized message to introduce yourself and explain why you'd like to connect..."
                                    value={connectMessage}
                                    onChange={(e) => setConnectMessage(e.target.value)}
                                    rows="4"
                                    required
                                />
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                        onClick={() => setShowConnectModal(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                    >
                                        Send Connection Request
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

export default StudentDashboard;