import { useState, useEffect } from 'react';
import heroImage from "../assets/Hero.jpg";
import romil from "../assets/romil.jpg";
import harshil from "../assets/harshil.jpg";
import fenil from "../assets/fenil.jpg";

// Enhanced Custom SVG Icons with animations
const NetworkIcon = () => (
    <svg className="w-12 h-12 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
    </svg>
);

const MentorshipIcon = () => (
    <svg className="w-12 h-12 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
        <path d="M6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
    </svg>
);

const EventsIcon = () => (
    <svg className="w-12 h-12 text-green-600" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
    </svg>
);

const OpportunitiesIcon = () => (
    <svg className="w-12 h-12 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
);

const GraduationIcon = () => (
    <svg className="w-16 h-16 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
    </svg>
);

const StudentIcon = () => (
    <svg className="w-16 h-16 text-green-500" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const AdminIcon = () => (
    <svg className="w-16 h-16 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
    </svg>
);

// Floating Animation Component
const FloatingElement = ({ children, delay = 0 }) => (
    <div className={`animate-pulse`} style={{ animationDelay: `${delay}ms` }}>
        {children}
    </div>
);

// Counter Animation Hook
const useCountUp = (end, duration = 2000) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }, [end, duration]);

    return count;
};

const AnimatedCounter = ({ end, suffix = '' }) => {
    const count = useCountUp(end);
    return <span>{count.toLocaleString()}{suffix}</span>;
};

const LandingPage = ({ onLoginClick }) => {
    const [activeTab, setActiveTab] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const testimonials = [
        {
            name: "Romil Shorathiya",
            role: "Tech Entrepreneur",
            year: "Class of 2018",
            quote: "The alumni network helped me find my co-founder and secure initial funding for my startup. Now we're a team of 50 people!",
            image: romil
        },
        {
            name: "Harshil Gondaliya",
            role: "Full stack developer",
            year: "Class of 2015",
            quote: "Through Alumni Hubions, I landed my dream job at Goldman Sachs and have been mentoring students ever since.",
            image: harshil
        },
        {
            name: "Fenil Vaghasiya",
            role: ".Net Developer",
            year: "Class of 2020",
            quote: "The scholarship I received from alumni donors changed my life. Now I'm working to create similar opportunities for others.",
            image: fenil
        }
    ];

    return (
        <div className="min-h-screen bg-white overflow-hidden">
            {/* Enhanced Hero Section with Parallax Effect */}
            <header id="home" className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                    <div className="absolute top-0 -right-4 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
                    <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
                </div>

                {/* Geometric Floating Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-10 w-20 h-20 border border-white border-opacity-20 rounded-lg rotate-45 animate-bounce" style={{ animationDuration: '3s' }}></div>
                    <div className="absolute bottom-40 right-20 w-16 h-16 bg-white bg-opacity-10 rounded-full animate-pulse" style={{ animationDuration: '4s' }}></div>
                    <div className="absolute top-60 right-40 w-12 h-12 border-2 border-yellow-400 border-opacity-40 rotate-12 animate-spin" style={{ animationDuration: '8s' }}></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 z-10">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Enhanced Hero Text */}
                        <div className={`text-center lg:text-left space-y-8 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <div className="space-y-6">
                                <div className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 rounded-full text-black text-sm font-semibold backdrop-blur-sm border border-white border-opacity-30 mb-4">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                                    10,000+ Active Alumni
                                </div>

                                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
                                    Connect.
                                    <span className="block bg-gradient-to-r from-yellow-400 via-pink-400 to-orange-500 bg-clip-text text-transparent">
                                        Grow.
                                    </span>
                                    <span className="block text-4xl sm:text-5xl lg:text-6xl">
                                        Succeed.
                                    </span>
                                </h1>

                                <p className="text-xl lg:text-2xl text-blue-100 max-w-2xl leading-relaxed">
                                    Join the most powerful alumni network where lifelong connections turn into career-defining opportunities.
                                </p>
                            </div>

                            {/* Enhanced CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <button
                                    onClick={onLoginClick}
                                    className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold rounded-2xl shadow-2xl hover:shadow-orange-500/25 transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <span className="relative flex items-center justify-center">
                                        🚀 Join as Alumni
                                    </span>
                                </button>

                                <button
                                    onClick={onLoginClick}
                                    className="group px-8 py-4 bg-white bg-opacity-20 backdrop-blur-lg text-blue font-semibold rounded-2xl border-2 border-white border-opacity-30 hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2"
                                >
                                    <span className="flex items-center justify-center">
                                        🎓 Student Access
                                    </span>
                                </button>
                            </div>

                            {/* Trust Indicators */}
                            <div className="flex items-center justify-center lg:justify-start space-x-8 pt-8 border-t border-white border-opacity-20">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">50+</div>
                                    <div className="text-sm text-blue-200">Countries</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">500+</div>
                                    <div className="text-sm text-blue-200">Companies</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">$2M+</div>
                                    <div className="text-sm text-blue-200">Scholarships</div>
                                </div>
                            </div>
                        </div>

                        {/* Enhanced Hero Visual */}
                        <div className={`relative transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                            <div className="relative z-10">
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-700">
                                    <img
                                        src={heroImage}
                                        alt="Alumni graduation"
                                        className="w-full h-auto object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                </div>

                                {/* Floating Stats Cards */}
                                <FloatingElement delay={0}>
                                    <div className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-2xl border border-gray-100">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                                <span className="text-2xl">🌟</span>
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-900 text-lg">98%</div>
                                                <div className="text-sm text-gray-500">Success Rate</div>
                                            </div>
                                        </div>
                                    </div>
                                </FloatingElement>

                                <FloatingElement delay={1000}>
                                    <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-2xl border border-gray-100">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                                <span className="text-2xl">💼</span>
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-900 text-lg">150K+</div>
                                                <div className="text-sm text-gray-500">Job Placements</div>
                                            </div>
                                        </div>
                                    </div>
                                </FloatingElement>
                            </div>

                            {/* Background Blur Elements */}
                            <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full filter blur-2xl opacity-30"></div>
                            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-r from-pink-400 to-orange-500 rounded-full filter blur-2xl opacity-30"></div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-12 border-2 border-white border-opacity-50 rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-white bg-opacity-70 rounded-full mt-2 animate-bounce"></div>
                    </div>
                </div>
            </header>

            {/* Enhanced Stats Section with Animation */}
            <section className="relative py-20 bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-100/50 to-purple-100/50"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Powered by Success</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { number: 10000, suffix: '+', label: 'Alumni Members', color: 'from-blue-600 to-purple-600', icon: '👥' },
                            { number: 500, suffix: '+', label: 'Companies', color: 'from-green-600 to-blue-600', icon: '🏢' },
                            { number: 50, suffix: '+', label: 'Countries', color: 'from-purple-600 to-pink-600', icon: '🌍' },
                            { number: 2, suffix: 'M+', label: 'Scholarships', color: 'from-orange-600 to-red-600', icon: '💰' }
                        ].map((stat, index) => (
                            <div key={index} className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border border-gray-100">
                                <div className="text-4xl mb-4">{stat.icon}</div>
                                <div className="relative mb-2">
                                    <h3 className={`text-4xl lg:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                                        <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                                    </h3>
                                    <div className={`absolute -inset-2 bg-gradient-to-r ${stat.color} rounded-lg blur opacity-0 group-hover:opacity-25 transition duration-300`}></div>
                                </div>
                                <p className="text-gray-600 font-semibold">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Enhanced Features Section */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
                            ✨ Why Choose Us
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                            Everything You Need to
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Succeed</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: <NetworkIcon />,
                                title: 'Global Network',
                                description: 'Connect with 10,000+ alumni across 50+ countries and 500+ companies worldwide.',
                                color: 'blue',
                                bgGradient: 'from-blue-400 to-blue-600'
                            },
                            {
                                icon: <MentorshipIcon />,
                                title: 'Smart Matching',
                                description: 'AI-powered mentor matching based on industry, interests, and career goals.',
                                color: 'purple',
                                bgGradient: 'from-purple-400 to-purple-600'
                            },
                            {
                                icon: <EventsIcon />,
                                title: 'Premium Events',
                                description: 'Exclusive access to high-quality networking events and industry workshops.',
                                color: 'green',
                                bgGradient: 'from-green-400 to-green-600'
                            },
                            {
                                icon: <OpportunitiesIcon />,
                                title: 'Career Boost',
                                description: 'Access hidden job markets and fast-track your career progression.',
                                color: 'orange',
                                bgGradient: 'from-orange-400 to-orange-600'
                            }
                        ].map((feature, index) => (
                            <div key={index} className="group relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                                <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border border-gray-100 group-hover:border-gray-200">
                                    <div className="mb-6">
                                        <div className={`inline-flex p-4 bg-gradient-to-br ${feature.bgGradient} rounded-2xl shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                                            <div className="text-white">
                                                {feature.icon}
                                            </div>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                                        {feature.description}
                                    </p>

                                    {/* Hover Arrow */}
                                    <div className="mt-4 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Enhanced Success Stories with Tab Navigation */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full filter blur-3xl opacity-20"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-4">
                            🏆 Success Stories
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                            Real People, Real
                            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"> Success</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-green-600 to-blue-600 mx-auto rounded-full"></div>
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex justify-center mb-12">
                        <div className="bg-white p-2 rounded-2xl shadow-lg border border-gray-200">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveTab(index)}
                                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeTab === index
                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                        }`}
                                >
                                    {index + 1}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Testimonial Card */}
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transform transition-all duration-700">
                            <div className="md:flex">
                                <div className="md:w-1/3 relative h-64 md:h-auto">
                                    <img
                                        src={testimonials[activeTab].image}
                                        alt={testimonials[activeTab].name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                    <div className="absolute bottom-4 left-4 text-white">
                                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-2 backdrop-blur-sm">
                                            <span className="text-2xl">⭐</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="md:w-2/3 p-8 lg:p-12">
                                    <div className="flex items-start space-x-4 mb-6">
                                        <div className="flex-shrink-0">
                                            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
                                                <span className="text-white text-2xl">"</span>
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <blockquote className="text-xl text-gray-700 leading-relaxed italic mb-6">
                                                {testimonials[activeTab].quote}
                                            </blockquote>
                                            <div>
                                                <h4 className="text-2xl font-bold text-gray-900 mb-2">
                                                    {testimonials[activeTab].name}
                                                </h4>
                                                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-blue-600">
                                                    <span className="font-semibold">{testimonials[activeTab].role}</span>
                                                    <span className="hidden sm:block">•</span>
                                                    <span className="text-sm">{testimonials[activeTab].year}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Rating Stars */}
                                    <div className="flex items-center space-x-1 mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                        <span className="text-sm text-gray-500 ml-2">5.0 • Verified Alumni</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Enhanced Events Section */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 to-purple-50/30"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-4">
                            📅 Upcoming Events
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                            Don't Miss Out on
                            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Amazing Events</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transform hover:scale-105 transition-all duration-500">
                            <div className="md:flex">
                                <div className="md:w-1/2 relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                                        alt="Annual Alumni Gala"
                                        className="w-full h-64 md:h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                                    <div className="absolute top-4 left-4">
                                        <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-xl px-3 py-1">
                                            <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">Featured Event</span>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-4 left-4">
                                        <div className="flex items-center space-x-2 text-white">
                                            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                                                <span className="text-sm font-bold">📍</span>
                                            </div>
                                            <span className="text-sm font-medium">Grand Ballroom, City Center</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="md:w-1/2 p-8 lg:p-12">
                                    <div className="flex items-start space-x-4 mb-6">
                                        <div className="flex-shrink-0">
                                            <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl p-4 text-center min-w-[80px] shadow-lg">
                                                <div className="text-sm font-semibold">NOV</div>
                                                <div className="text-2xl font-bold">15</div>
                                                <div className="text-xs opacity-90">2024</div>
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                                                Annual Alumni Gala 2024
                                            </h3>
                                            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                                                Join us for an unforgettable evening of celebration, networking, and recognition.
                                                This year's theme: <span className="font-semibold text-purple-600">"Building Bridges to Tomorrow"</span>
                                            </p>

                                            {/* Event Details */}
                                            <div className="space-y-3 mb-8">
                                                <div className="flex items-center text-gray-600">
                                                    <svg className="w-5 h-5 mr-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                    </svg>
                                                    7:00 PM - 11:00 PM
                                                </div>
                                                <div className="flex items-center text-gray-600">
                                                    <svg className="w-5 h-5 mr-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zM8 6V5a2 2 0 114 0v1H8zm.707 3.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L11 9.586l-2.293-2.293z" clipRule="evenodd" />
                                                    </svg>
                                                    200+ Expected Attendees
                                                </div>
                                                <div className="flex items-center text-gray-600">
                                                    <svg className="w-5 h-5 mr-3 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    Cocktails, Dinner & Awards
                                                </div>
                                            </div>

                                            <div className="flex flex-col sm:flex-row gap-4">
                                                <button className="flex-1 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/25 transform hover:-translate-y-1 transition-all duration-300">
                                                    Register Now
                                                </button>
                                                <button className="flex-1 px-8 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-purple-300 hover:text-purple-600 transition-all duration-300">
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Enhanced CTA Section with Interactive Role Cards */}
            <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 relative overflow-hidden">
                {/* Enhanced Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="mb-20">
                        <div className="inline-flex items-center px-6 py-3 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-black text-sm font-semibold mb-6 border border-white border-opacity-30">
                            🚀 Ready to Transform Your Career?
                        </div>
                        <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            Your Journey
                            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"> Starts Here</span>
                        </h2>
                        <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
                            Join thousands of successful professionals who've transformed their careers through our platform
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Alumni Card */}
                        <div
                            onClick={onLoginClick}
                            className="group relative bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 cursor-pointer transform hover:-translate-y-6 transition-all duration-500 hover:bg-opacity-20 border border-white border-opacity-20 hover:border-opacity-40 shadow-2xl hover:shadow-orange-500/25"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-600/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative">
                                <div className="mb-8 flex justify-center">
                                    <div className="p-6 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                                        <GraduationIcon />
                                    </div>
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-orange mb-4">I'm an Alumni</h3>
                                <p className="text-black mb-8 leading-relaxed text-lg">
                                    Expand your network, mentor the next generation, and unlock new career opportunities
                                </p>

                                {/* Features List */}
                                <div className="space-y-3 mb-8 text-left">
                                    <div className="flex items-center text-black">
                                        <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                                        <span className="text-sm">Global networking opportunities</span>
                                    </div>
                                    <div className="flex items-center text-black">
                                        <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                                        <span className="text-sm">Exclusive industry events</span>
                                    </div>
                                    <div className="flex items-center text-black">
                                        <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                                        <span className="text-sm">Mentorship programs</span>
                                    </div>
                                </div>

                                <button className="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold rounded-2xl shadow-2xl hover:shadow-orange-500/50 transform hover:-translate-y-1 transition-all duration-300 text-lg">
                                    Join as Alumni →
                                </button>
                            </div>
                        </div>

                        {/* Student Card */}
                        <div
                            onClick={onLoginClick}
                            className="group relative bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 cursor-pointer transform hover:-translate-y-6 transition-all duration-500 hover:bg-opacity-20 border border-white border-opacity-20 hover:border-opacity-40 shadow-2xl hover:shadow-green-500/25"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-blue-600/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative">
                                <div className="mb-8 flex justify-center">
                                    <div className="p-6 bg-gradient-to-br from-green-500 to-blue-600 rounded-3xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                                        <StudentIcon />
                                    </div>
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-black mb-4">I'm a Student</h3>
                                <p className="text-black mb-8 leading-relaxed text-lg">
                                    Connect with successful alumni, find mentors, and fast-track your career journey
                                </p>

                                {/* Features List */}
                                <div className="space-y-3 mb-8 text-left">
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                                        <span className="text-sm text-black">1-on-1 mentorship matching</span>
                                    </div>
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                                        <span className="text-sm text-black">Internship opportunities</span>
                                    </div>
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                                        <span className="text-sm text-black">Career guidance workshops</span>
                                    </div>
                                </div>

                                <button className="w-full px-8 py-4 bg-white bg-opacity-20 backdrop-blur-sm text-black font-bold rounded-2xl border-2 border-white border-opacity-30 hover:bg-white hover:text-green-600 transition-all duration-300 shadow-2xl text-lg">
                                    Student Access →
                                </button>
                            </div>
                        </div>

                        {/* Admin Card */}
                        <div
                            onClick={onLoginClick}
                            className="group relative bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 cursor-pointer transform hover:-translate-y-6 transition-all duration-500 hover:bg-opacity-20 border border-white border-opacity-20 hover:border-opacity-40 shadow-2xl hover:shadow-purple-500/25"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative">
                                <div className="mb-8 flex justify-center">
                                    <div className="p-6 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                                        <AdminIcon />
                                    </div>
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-black mb-4">I'm an Admin</h3>
                                <p className="text-black mb-8 leading-relaxed text-lg">
                                    Manage the platform, foster community growth, and drive meaningful connections
                                </p>

                                {/* Features List */}
                                <div className="space-y-3 mb-8 text-left">
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                                        <span className="text-sm text-black">Advanced analytics dashboard</span>
                                    </div>
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                                        <span className="text-sm text-black">Community management tools</span>
                                    </div>
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                                        <span className="text-sm text-black">Event coordination platform</span>
                                    </div>
                                </div>

                                <button className="w-full px-8 py-4 bg-transparent text-black font-bold rounded-2xl border-2 border-white border-opacity-50 hover:bg-white hover:text-purple-600 transition-all duration-300 shadow-2xl text-lg">
                                    Admin Login →
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="mt-16 text-center">
                        <p className="text-blue-100 text-lg mb-6">
                            Join <span className="font-bold text-white">10,000+ professionals</span> who've already transformed their careers
                        </p>
                        <div className="flex items-center justify-center space-x-2">
                            <div className="flex -space-x-2">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full border-2 border-white"></div>
                                ))}
                            </div>
                            <span className="text-blue-100 text-sm ml-4">+10,000 others</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;