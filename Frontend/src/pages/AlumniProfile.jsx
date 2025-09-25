import React, { useState } from 'react';
import {
    UserIcon,
    BriefcaseIcon,
    AcademicCapIcon,
    StarIcon,
    MapPinIcon,
    CalendarIcon,
    EnvelopeIcon,
    PhoneIcon,
    GlobeAltIcon,
    PencilIcon,
    PlusIcon,
    TrophyIcon,
    UserGroupIcon,
    HeartIcon,
    BuildingOffice2Icon,
    CurrencyDollarIcon,
    ClockIcon,
    ChartBarIcon,
    LightBulbIcon,
    HandRaisedIcon
} from '@heroicons/react/24/outline';

const AlumniProfile = () => {
    const [activeTab, setActiveTab] = useState('overview');

    // Mock alumni data
    const alumniData = {
        name: "Dr. Sarah Chen",
        graduationYear: "2015",
        degree: "M.S. Computer Science",
        currentPosition: "Senior AI Research Scientist",
        company: "Google DeepMind",
        email: "sarah.chen@gmail.com",
        phone: "+1 (555) 987-6543",
        location: "Mountain View, CA",
        joinDate: "Class of 2015",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
        bio: "Passionate AI researcher with 8+ years of experience in machine learning and natural language processing. Committed to advancing AI ethics and mentoring the next generation of technologists.",
        experience: "8+ Years",
        mentees: "15+ Students",
        donations: "$50,000+",
        expertise: ["Artificial Intelligence", "Machine Learning", "NLP", "Deep Learning", "Python", "TensorFlow", "Research", "Leadership"],
        careerPath: [
            {
                position: "Senior AI Research Scientist",
                company: "Google DeepMind",
                duration: "2020 - Present",
                description: "Leading research in large language models and AI safety",
                achievements: ["Published 12 research papers", "Led team of 8 researchers", "Keynote speaker at NeurIPS 2023"]
            },
            {
                position: "Machine Learning Engineer",
                company: "OpenAI",
                duration: "2018 - 2020",
                description: "Developed ML models for natural language understanding",
                achievements: ["Improved model accuracy by 25%", "Mentored junior engineers", "Filed 3 patents"]
            },
            {
                position: "Data Scientist",
                company: "Facebook",
                duration: "2015 - 2018",
                description: "Built recommendation systems and analytics platforms",
                achievements: ["Launched personalization features", "Reduced query time by 40%", "Led data visualization projects"]
            }
        ],
        achievements: [
            { title: "AI Researcher of the Year", organization: "Tech Innovation Awards", year: "2023", type: "Professional" },
            { title: "Top 40 Under 40 in Tech", organization: "TechCrunch", year: "2022", type: "Recognition" },
            { title: "Distinguished Alumni Award", organization: "University", year: "2021", type: "Academic" },
            { title: "Women in AI Leadership Award", organization: "AI Society", year: "2020", type: "Leadership" }
        ],
        mentorship: [
            { student: "Michael Rodriguez", field: "Machine Learning", duration: "2023 - Present", status: "Active" },
            { student: "Priya Patel", field: "Data Science", duration: "2022 - 2023", status: "Completed" },
            { student: "David Kim", field: "AI Research", duration: "2021 - 2022", status: "Completed" }
        ],
        contributions: [
            { type: "Scholarship Fund", amount: "$25,000", year: "2023", impact: "5 students supported" },
            { type: "Lab Equipment", amount: "$15,000", year: "2022", impact: "CS Department upgrade" },
            { type: "Guest Lectures", amount: "Pro Bono", year: "2023", impact: "200+ students reached" }
        ]
    };

    const TabButton = ({ id, label, icon: Icon, isActive }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${isActive
                    ? 'bg-indigo-100 text-indigo-700 shadow-md'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`}
        >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
        </button>
    );

    const ExperienceCard = ({ experience }) => (
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-500">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-gray-800">{experience.position}</h3>
                    <p className="text-lg font-semibold text-indigo-600">{experience.company}</p>
                </div>
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                    {experience.duration}
                </span>
            </div>
            <p className="text-gray-600 mb-4">{experience.description}</p>
            <div>
                <h4 className="font-semibold text-gray-800 mb-2">Key Achievements:</h4>
                <ul className="list-disc list-inside space-y-1">
                    {experience.achievements.map((achievement, index) => (
                        <li key={index} className="text-gray-600 text-sm">{achievement}</li>
                    ))}
                </ul>
            </div>
        </div>
    );

    const AchievementCard = ({ achievement }) => (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
            <div className="flex items-start space-x-4">
                <TrophyIcon className="w-8 h-8 text-yellow-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                    <h4 className="font-bold text-gray-800 text-lg">{achievement.title}</h4>
                    <p className="text-orange-600 font-medium">{achievement.organization}</p>
                    <div className="flex justify-between items-center mt-2">
                        <span className="text-sm text-gray-600">{achievement.year}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${achievement.type === 'Professional' ? 'bg-blue-100 text-blue-800' :
                                achievement.type === 'Academic' ? 'bg-green-100 text-green-800' :
                                    achievement.type === 'Leadership' ? 'bg-purple-100 text-purple-800' :
                                        'bg-gray-100 text-gray-800'
                            }`}>
                            {achievement.type}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );

    const MentorshipCard = ({ mentorship }) => (
        <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h4 className="font-semibold text-gray-800">{mentorship.student}</h4>
                    <p className="text-indigo-600 text-sm">{mentorship.field}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${mentorship.status === 'Active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                    {mentorship.status}
                </span>
            </div>
            <p className="text-gray-600 text-sm">{mentorship.duration}</p>
        </div>
    );

    const ContributionCard = ({ contribution }) => (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center space-x-3 mb-2">
                <CurrencyDollarIcon className="w-6 h-6 text-green-600" />
                <h4 className="font-semibold text-gray-800">{contribution.type}</h4>
            </div>
            <div className="flex justify-between items-center">
                <div>
                    <p className="font-bold text-green-600">{contribution.amount}</p>
                    <p className="text-sm text-gray-600">{contribution.year}</p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-medium text-gray-700">{contribution.impact}</p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                        {/* Profile Picture */}
                        <div className="relative">
                            <img
                                src={alumniData.avatar}
                                alt={alumniData.name}
                                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
                            />
                            <div className="absolute bottom-2 right-2 bg-indigo-500 text-white p-2 rounded-full shadow-lg">
                                <TrophyIcon className="w-4 h-4" />
                            </div>
                        </div>

                        {/* Profile Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-4xl font-bold mb-2">{alumniData.name}</h1>
                            <p className="text-xl text-indigo-100 mb-2">{alumniData.currentPosition}</p>
                            <p className="text-lg text-indigo-200 mb-4">
                                {alumniData.company} • {alumniData.joinDate}
                            </p>

                            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                                <div className="flex items-center">
                                    <MapPinIcon className="w-4 h-4 mr-1" />
                                    {alumniData.location}
                                </div>
                                <div className="flex items-center">
                                    <AcademicCapIcon className="w-4 h-4 mr-1" />
                                    {alumniData.degree}
                                </div>
                                <div className="flex items-center">
                                    <ClockIcon className="w-4 h-4 mr-1" />
                                    {alumniData.experience}
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm">
                                <div className="text-2xl font-bold">{alumniData.mentees.split('+')[0]}+</div>
                                <div className="text-sm text-indigo-100">Mentees</div>
                            </div>
                            <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm">
                                <div className="text-2xl font-bold">{alumniData.donations.split('$')[1].split(',')[0]}K+</div>
                                <div className="text-sm text-indigo-100">Donated</div>
                            </div>
                            <div className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm">
                                <div className="text-2xl font-bold">{alumniData.graduationYear}</div>
                                <div className="text-sm text-indigo-100">Graduate</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="lg:w-1/4">
                        {/* Contact Info */}
                        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact</h3>
                            <div className="space-y-3">
                                <div className="flex items-center space-x-3 text-sm">
                                    <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                                    <span className="text-gray-600">{alumniData.email}</span>
                                </div>
                                <div className="flex items-center space-x-3 text-sm">
                                    <PhoneIcon className="w-4 h-4 text-gray-400" />
                                    <span className="text-gray-600">{alumniData.phone}</span>
                                </div>
                                <div className="flex items-center space-x-3 text-sm">
                                    <BuildingOffice2Icon className="w-4 h-4 text-gray-400" />
                                    <span className="text-gray-600">{alumniData.company}</span>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-200">
                                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors">
                                    Connect
                                </button>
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
                                    id="career"
                                    label="Career Path"
                                    icon={BriefcaseIcon}
                                    isActive={activeTab === 'career'}
                                />
                                <TabButton
                                    id="achievements"
                                    label="Achievements"
                                    icon={TrophyIcon}
                                    isActive={activeTab === 'achievements'}
                                />
                                <TabButton
                                    id="mentorship"
                                    label="Mentorship"
                                    icon={UserGroupIcon}
                                    isActive={activeTab === 'mentorship'}
                                />
                                <TabButton
                                    id="contributions"
                                    label="Contributions"
                                    icon={HeartIcon}
                                    isActive={activeTab === 'contributions'}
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
                                        <button className="text-indigo-600 hover:text-indigo-800">
                                            <PencilIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed mb-6">{alumniData.bio}</p>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <h3 className="font-semibold text-gray-800 mb-3">Current Role</h3>
                                            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4">
                                                <p className="font-bold text-indigo-800">{alumniData.currentPosition}</p>
                                                <p className="text-indigo-600">{alumniData.company}</p>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-800 mb-3">Education</h3>
                                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                                                <p className="font-bold text-blue-800">{alumniData.degree}</p>
                                                <p className="text-blue-600">Graduated {alumniData.graduationYear}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Expertise Section */}
                                <div className="bg-white rounded-xl shadow-md p-6">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Expertise</h2>
                                    <div className="flex flex-wrap gap-3">
                                        {alumniData.expertise.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium border border-indigo-200"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Impact Metrics */}
                                <div className="grid md:grid-cols-3 gap-6">
                                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl p-6 text-center">
                                        <UserGroupIcon className="w-10 h-10 mx-auto mb-3" />
                                        <div className="text-3xl font-bold mb-1">{alumniData.mentees.split('+')[0]}+</div>
                                        <div className="text-blue-100">Students Mentored</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl p-6 text-center">
                                        <CurrencyDollarIcon className="w-10 h-10 mx-auto mb-3" />
                                        <div className="text-3xl font-bold mb-1">{alumniData.donations}</div>
                                        <div className="text-green-100">Total Contributions</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white rounded-xl p-6 text-center">
                                        <ChartBarIcon className="w-10 h-10 mx-auto mb-3" />
                                        <div className="text-3xl font-bold mb-1">{alumniData.experience}</div>
                                        <div className="text-purple-100">Industry Experience</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Career Path Tab */}
                        {activeTab === 'career' && (
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold text-gray-800">Career Journey</h2>
                                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center space-x-2">
                                        <PlusIcon className="w-4 h-4" />
                                        <span>Add Experience</span>
                                    </button>
                                </div>
                                <div className="space-y-6">
                                    {alumniData.careerPath.map((experience, index) => (
                                        <ExperienceCard key={index} experience={experience} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Achievements Tab */}
                        {activeTab === 'achievements' && (
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold text-gray-800">Awards & Recognition</h2>
                                    <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center space-x-2">
                                        <PlusIcon className="w-4 h-4" />
                                        <span>Add Achievement</span>
                                    </button>
                                </div>
                                <div className="grid gap-4">
                                    {alumniData.achievements.map((achievement, index) => (
                                        <AchievementCard key={index} achievement={achievement} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Mentorship Tab */}
                        {activeTab === 'mentorship' && (
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold text-gray-800">Mentoring Students</h2>
                                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center space-x-2">
                                        <HandRaisedIcon className="w-4 h-4" />
                                        <span>Offer Mentorship</span>
                                    </button>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {alumniData.mentorship.map((mentorship, index) => (
                                        <MentorshipCard key={index} mentorship={mentorship} />
                                    ))}
                                </div>
                                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                                    <div className="flex items-center space-x-3 mb-4">
                                        <LightBulbIcon className="w-8 h-8 text-blue-600" />
                                        <h3 className="text-lg font-semibold text-blue-800">Mentoring Philosophy</h3>
                                    </div>
                                    <p className="text-blue-700">
                                        "I believe in empowering the next generation through hands-on guidance and real-world experience sharing.
                                        Every student has unique potential that can be unlocked with the right mentorship approach."
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Contributions Tab */}
                        {activeTab === 'contributions' && (
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold text-gray-800">Giving Back</h2>
                                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center space-x-2">
                                        <HeartIcon className="w-4 h-4" />
                                        <span>Make Contribution</span>
                                    </button>
                                </div>
                                <div className="grid gap-4">
                                    {alumniData.contributions.map((contribution, index) => (
                                        <ContributionCard key={index} contribution={contribution} />
                                    ))}
                                </div>
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 text-center border border-green-200">
                                    <HeartIcon className="w-16 h-16 text-green-600 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Make a Difference</h3>
                                    <p className="text-gray-600 mb-6">
                                        Support current students and university programs through donations, scholarships, or volunteer opportunities.
                                    </p>
                                    <div className="flex justify-center space-x-4">
                                        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold">
                                            Donate Now
                                        </button>
                                        <button className="border border-green-600 text-green-600 hover:bg-green-50 px-6 py-3 rounded-lg font-semibold">
                                            Volunteer
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlumniProfile;
