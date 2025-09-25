import React, { useState } from 'react';
import {
    UserIcon,
    AcademicCapIcon,
    BriefcaseIcon,
    StarIcon,
    MapPinIcon,
    CalendarIcon,
    EnvelopeIcon,
    PhoneIcon,
    GlobeAltIcon,
    PencilIcon,
    PlusIcon,
    BookOpenIcon,
    TrophyIcon,
    UserGroupIcon,
    ChartBarIcon,
    CodeBracketIcon,
    ClockIcon
} from '@heroicons/react/24/outline';

const StudentProfile = () => {
    const [activeTab, setActiveTab] = useState('overview');

    // Mock student data
    const studentData = {
        name: "Alex Johnson",
        rollNumber: "CS21B1234",
        year: "3rd Year",
        branch: "Computer Science Engineering",
        email: "alex.johnson@university.edu",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        joinDate: "August 2021",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        gpa: "8.7/10",
        completedCredits: "95/160",
        expectedGraduation: "May 2025",
        bio: "Passionate computer science student with interests in AI/ML and full-stack development. Always eager to learn and contribute to innovative projects.",
        skills: ["React", "Python", "JavaScript", "Node.js", "MongoDB", "Machine Learning", "Data Structures", "Algorithms"],
        interests: ["Artificial Intelligence", "Web Development", "Data Science", "Blockchain", "Mobile App Development"],
        projects: [
            {
                title: "AI-Powered Task Manager",
                description: "A smart task management app using NLP for automatic categorization",
                tech: ["React", "Python", "TensorFlow", "MongoDB"],
                status: "Completed",
                link: "https://github.com/alexj/ai-task-manager"
            },
            {
                title: "Campus Connect Platform",
                description: "Social networking platform for university students",
                tech: ["MERN Stack", "Socket.io", "AWS"],
                status: "In Progress",
                link: "https://github.com/alexj/campus-connect"
            }
        ],
        achievements: [
            { title: "Dean's List", date: "Fall 2023", type: "Academic" },
            { title: "Hackathon Winner", date: "March 2023", type: "Competition" },
            { title: "Open Source Contributor", date: "2023", type: "Community" }
        ],
        courses: [
            { name: "Data Structures & Algorithms", grade: "A+", credits: 4 },
            { name: "Machine Learning", grade: "A", credits: 3 },
            { name: "Web Development", grade: "A+", credits: 3 },
            { name: "Database Systems", grade: "A-", credits: 4 }
        ]
    };

    const TabButton = ({ id, label, icon: Icon, isActive }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${isActive
                    ? 'bg-blue-100 text-blue-700 shadow-md'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`}
        >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
        </button>
    );

    const SkillBadge = ({ skill, level = "Intermediate" }) => (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-full px-4 py-2 text-sm">
            <span className="font-medium text-blue-800">{skill}</span>
            <span className="text-blue-600 text-xs ml-2">• {level}</span>
        </div>
    );

    const ProjectCard = ({ project }) => (
        <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-100">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${project.status === 'Completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                    {project.status}
                </span>
            </div>
            <p className="text-gray-600 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                        {tech}
                    </span>
                ))}
            </div>
            <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
            >
                <GlobeAltIcon className="w-4 h-4 mr-1" />
                View Project
            </a>
        </div>
    );

    const AchievementCard = ({ achievement }) => (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200">
            <div className="flex items-center space-x-3">
                <TrophyIcon className="w-8 h-8 text-yellow-600" />
                <div>
                    <h4 className="font-semibold text-gray-800">{achievement.title}</h4>
                    <p className="text-sm text-gray-600">{achievement.date} • {achievement.type}</p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                        {/* Profile Picture */}
                        <div className="relative">
                            <img
                                src={studentData.avatar}
                                alt={studentData.name}
                                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
                            />
                            <button className="absolute bottom-2 right-2 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full shadow-lg transition-colors">
                                <PencilIcon className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Profile Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-4xl font-bold mb-2">{studentData.name}</h1>
                            <p className="text-xl text-blue-100 mb-2">{studentData.rollNumber}</p>
                            <p className="text-lg text-blue-200 mb-4">
                                {studentData.year} • {studentData.branch}
                            </p>

                            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                                <div className="flex items-center">
                                    <MapPinIcon className="w-4 h-4 mr-1" />
                                    {studentData.location}
                                </div>
                                <div className="flex items-center">
                                    <CalendarIcon className="w-4 h-4 mr-1" />
                                    Joined {studentData.joinDate}
                                </div>
                                <div className="flex items-center">
                                    <AcademicCapIcon className="w-4 h-4 mr-1" />
                                    GPA: {studentData.gpa}
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="flex flex-col space-y-3">
                            <button className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-2 rounded-lg font-semibold transition-colors shadow-md">
                                Edit Profile
                            </button>
                            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors shadow-md">
                                Connect
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="lg:w-1/4">
                        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">GPA</span>
                                    <span className="font-bold text-blue-600">{studentData.gpa}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Credits</span>
                                    <span className="font-bold text-green-600">{studentData.completedCredits}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Graduation</span>
                                    <span className="font-bold text-purple-600">{studentData.expectedGraduation}</span>
                                </div>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact</h3>
                            <div className="space-y-3">
                                <div className="flex items-center space-x-3 text-sm">
                                    <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                                    <span className="text-gray-600">{studentData.email}</span>
                                </div>
                                <div className="flex items-center space-x-3 text-sm">
                                    <PhoneIcon className="w-4 h-4 text-gray-400" />
                                    <span className="text-gray-600">{studentData.phone}</span>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Tabs */}
                        <div className="bg-white rounded-xl shadow-md p-4">
                            <nav className="space-y-2">
                                <TabButton
                                    id="overview"
                                    label="Overview"
                                    icon={UserIcon}
                                    isActive={activeTab === 'overview'}
                                />
                                <TabButton
                                    id="academics"
                                    label="Academics"
                                    icon={AcademicCapIcon}
                                    isActive={activeTab === 'academics'}
                                />
                                <TabButton
                                    id="projects"
                                    label="Projects"
                                    icon={CodeBracketIcon}
                                    isActive={activeTab === 'projects'}
                                />
                                <TabButton
                                    id="achievements"
                                    label="Achievements"
                                    icon={TrophyIcon}
                                    isActive={activeTab === 'achievements'}
                                />
                                <TabButton
                                    id="connections"
                                    label="Connections"
                                    icon={UserGroupIcon}
                                    isActive={activeTab === 'connections'}
                                />
                            </nav>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:w-3/4">
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                {/* About Section */}
                                <div className="bg-white rounded-xl shadow-md p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-2xl font-bold text-gray-800">About Me</h2>
                                        <button className="text-blue-600 hover:text-blue-800">
                                            <PencilIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed">{studentData.bio}</p>
                                </div>

                                {/* Skills Section */}
                                <div className="bg-white rounded-xl shadow-md p-6">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Technical Skills</h2>
                                    <div className="flex flex-wrap gap-3">
                                        {studentData.skills.map((skill, index) => (
                                            <SkillBadge key={index} skill={skill} />
                                        ))}
                                    </div>
                                </div>

                                {/* Interests Section */}
                                <div className="bg-white rounded-xl shadow-md p-6">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Interests</h2>
                                    <div className="flex flex-wrap gap-3">
                                        {studentData.interests.map((interest, index) => (
                                            <span
                                                key={index}
                                                className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium"
                                            >
                                                {interest}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Academics Tab */}
                        {activeTab === 'academics' && (
                            <div className="space-y-6">
                                <div className="bg-white rounded-xl shadow-md p-6">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Academic Performance</h2>
                                    <div className="grid gap-4">
                                        {studentData.courses.map((course, index) => (
                                            <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                                                <div>
                                                    <h3 className="font-semibold text-gray-800">{course.name}</h3>
                                                    <p className="text-sm text-gray-600">{course.credits} Credits</p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full font-semibold ${course.grade.startsWith('A')
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-blue-100 text-blue-800'
                                                    }`}>
                                                    {course.grade}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Projects Tab */}
                        {activeTab === 'projects' && (
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold text-gray-800">My Projects</h2>
                                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center space-x-2">
                                        <PlusIcon className="w-4 h-4" />
                                        <span>Add Project</span>
                                    </button>
                                </div>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {studentData.projects.map((project, index) => (
                                        <ProjectCard key={index} project={project} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Achievements Tab */}
                        {activeTab === 'achievements' && (
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold text-gray-800">Achievements & Awards</h2>
                                    <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center space-x-2">
                                        <PlusIcon className="w-4 h-4" />
                                        <span>Add Achievement</span>
                                    </button>
                                </div>
                                <div className="grid gap-4">
                                    {studentData.achievements.map((achievement, index) => (
                                        <AchievementCard key={index} achievement={achievement} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Connections Tab */}
                        {activeTab === 'connections' && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold text-gray-800">Alumni Connections</h2>
                                <div className="bg-white rounded-xl shadow-md p-8 text-center">
                                    <UserGroupIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Connect with Alumni</h3>
                                    <p className="text-gray-600 mb-6">
                                        Start building your professional network by connecting with alumni in your field.
                                    </p>
                                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">
                                        Find Alumni
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
