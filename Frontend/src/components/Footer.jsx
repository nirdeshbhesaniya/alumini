import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const handleNavigation = (path) => {
        console.log(`Navigate to: ${path}`);
    };

    const handleSocialClick = (platform) => {
        const socialLinks = {
            linkedin: 'https://linkedin.com/company/Alumni Hub',
            twitter: 'https://twitter.com/Alumni Hub',
            instagram: 'https://instagram.com/Alumni Hub',
            email: 'mailto:contact@Alumni Hub.com'
        };

        if (socialLinks[platform]) {
            window.open(socialLinks[platform], '_blank');
        }
    };

    return (
        <footer className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 border-t-2 border-blue-100">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center mb-6 group">
                            <div className=" p-3 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                                <svg className="w-10 h-10 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <span className="ml-4 text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Alumni Hub
                            </span>
                        </div>
                        <p className="text-gray-600 text-lg mb-6 leading-relaxed max-w-md">
                            Connecting alumni worldwide to build lasting professional relationships and meaningful career opportunities.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                                🎓 Professional Network
                            </span>
                            <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                                🤝 Career Growth
                            </span>
                            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                                🌍 Global Community
                            </span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-6 relative">
                            Quick Links
                            <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { label: 'About Us', path: '/about', icon: '🏢' },
                                { label: 'Events', path: '/events', icon: '📅' },
                                { label: 'Success Stories', path: '/success-stories', icon: '🌟' },
                                { label: 'Contact', path: '/contact', icon: '📞' },
                                { label: 'Privacy Policy', path: '/privacy', icon: '🔒' },
                                { label: 'Terms of Service', path: '/terms', icon: '📋' }
                            ].map((link) => (
                                <li key={link.path}>
                                    <button
                                        onClick={() => handleNavigation(link.path)}
                                        className="group flex items-center text-gray-600 hover:text-blue-600 transition-all duration-300 hover:translate-x-1"
                                    >
                                        <span className="mr-3 group-hover:scale-110 transition-transform duration-300">
                                            {link.icon}
                                        </span>
                                        <span className="font-medium group-hover:font-semibold">
                                            {link.label}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Media & Contact */}
                    <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-6 relative">
                            Connect With Us
                            <div className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                        </h4>

                        {/* Social Icons */}
                        <div className="flex gap-4 mb-8">
                            <button
                                onClick={() => handleSocialClick('linkedin')}
                                className="group bg-white p-3 rounded-xl shadow-md hover:shadow-xl border-2 border-blue-100 hover:border-blue-500 transition-all duration-300 hover:scale-110"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-6 h-6 text-blue-600 group-hover:text-blue-700" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </button>

                            <button
                                onClick={() => handleSocialClick('twitter')}
                                className="group bg-white p-3 rounded-xl shadow-md hover:shadow-xl border-2 border-blue-100 hover:border-blue-400 transition-all duration-300 hover:scale-110"
                                aria-label="Twitter/X"
                            >
                                <svg className="w-6 h-6 text-blue-500 group-hover:text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </button>

                            <button
                                onClick={() => handleSocialClick('instagram')}
                                className="group bg-white p-3 rounded-xl shadow-md hover:shadow-xl border-2 border-pink-100 hover:border-pink-400 transition-all duration-300 hover:scale-110"
                                aria-label="Instagram"
                            >
                                <svg className="w-6 h-6 text-pink-500 group-hover:text-pink-600" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </button>

                            <button
                                onClick={() => handleSocialClick('email')}
                                className="group bg-white p-3 rounded-xl shadow-md hover:shadow-xl border-2 border-green-100 hover:border-green-400 transition-all duration-300 hover:scale-110"
                                aria-label="Email"
                            >
                                <svg className="w-6 h-6 text-green-500 group-hover:text-green-600" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                </svg>
                            </button>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <div className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-300">
                                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mr-3">
                                    <span className="text-lg">📧</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Email</p>
                                    <p className="font-medium">contact@Alumni Hub.com</p>
                                </div>
                            </div>
                            <div className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-300">
                                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mr-3">
                                    <span className="text-lg">📞</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Phone</p>
                                    <p className="font-medium">+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-300">
                                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mr-3">
                                    <span className="text-lg">📍</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Address</p>
                                    <p className="font-medium">123 University Avenue<br />City, State 12345</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 border-t border-blue-200">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="flex items-center mb-4 md:mb-0">
                            <div className="bg-white bg-opacity-20 p-2 rounded-lg mr-3">
                                <span className="text-white text-lg">❤️</span>
                            </div>
                            <p className="text-white font-medium">
                                Made with love for connecting alumni worldwide
                            </p>
                        </div>

                        <div className="flex items-center space-x-6">
                            <p className="text-blue-100 font-medium">
                                © {currentYear} Alumni Hub. All rights reserved.
                            </p>
                        </div>
                    </div>

                    {/* Policy Links */}
                    <div className="flex flex-wrap justify-center md:justify-end items-center gap-4 mt-4 pt-4 border-t border-blue-500 border-opacity-30">
                        <button
                            onClick={() => handleNavigation('/privacy')}
                            className="text-blue-100 hover:text-white font-medium transition-colors duration-300 hover:underline"
                        >
                            Privacy Policy
                        </button>
                        <span className="text-blue-300">•</span>
                        <button
                            onClick={() => handleNavigation('/terms')}
                            className="text-blue-100 hover:text-white font-medium transition-colors duration-300 hover:underline"
                        >
                            Terms of Service
                        </button>
                        <span className="text-blue-300">•</span>
                        <button
                            onClick={() => handleNavigation('/cookies')}
                            className="text-blue-100 hover:text-white font-medium transition-colors duration-300 hover:underline"
                        >
                            Cookie Policy
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;