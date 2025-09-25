import React, { useState } from 'react';
import {
  AcademicCapIcon,
  UserGroupIcon,
  GlobeAltIcon,
  HeartIcon,
  StarIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');

  const stats = [
    { label: 'Alumni Network', value: '50,000+', icon: UserGroupIcon, color: 'text-blue-600' },
    { label: 'Years of Excellence', value: '75+', icon: CalendarIcon, color: 'text-green-600' },
    { label: 'Countries Reached', value: '120+', icon: GlobeAltIcon, color: 'text-purple-600' },
    { label: 'Awards Won', value: '200+', icon: TrophyIcon, color: 'text-yellow-600' },
  ];

  const timeline = [
    {
      year: '1949',
      title: 'Foundation',
      description: 'Established as a premier technical institution with a vision to create world-class engineers.',
      milestone: 'Founded with 50 students'
    },
    {
      year: '1965',
      title: 'First Graduation',
      description: 'Our first batch of engineers graduated and went on to make significant contributions to industry.',
      milestone: '120 graduates'
    },
    {
      year: '1980',
      title: 'Research Excellence',
      description: 'Established research centers and began groundbreaking research in emerging technologies.',
      milestone: 'First PhD programs'
    },
    {
      year: '1995',
      title: 'Global Recognition',
      description: 'Received international accreditation and partnerships with leading global universities.',
      milestone: 'ABET Accreditation'
    },
    {
      year: '2010',
      title: 'Digital Transformation',
      description: 'Launched online platforms and digital initiatives to connect alumni worldwide.',
      milestone: 'Alumni Network Platform'
    },
    {
      year: '2024',
      title: 'Innovation Hub',
      description: 'Became a leading innovation hub fostering entrepreneurship and startups.',
      milestone: '500+ Startups Incubated'
    }
  ];

  const leadership = [
    {
      name: 'Dr. Rajesh Kumar',
      position: 'Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      bio: 'Leading the institution with over 25 years of academic excellence and research innovation.',
      education: 'PhD from MIT, MS from Stanford',
      specialization: 'Computer Science & AI'
    },
    {
      name: 'Prof. Anita Sharma',
      position: 'Deputy Director (Academics)',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b68886c5?w=300&h=300&fit=crop&crop=face',
      bio: 'Pioneering educational reforms and curriculum development for modern industry needs.',
      education: 'PhD from IIT Delhi, MS from Carnegie Mellon',
      specialization: 'Mechanical Engineering & Robotics'
    },
    {
      name: 'Dr. Vikram Singh',
      position: 'Alumni Relations Head',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      bio: 'Fostering strong alumni relationships and building bridges between industry and academia.',
      education: 'PhD from Oxford, MBA from Wharton',
      specialization: 'Industrial Relations & Management'
    },
    {
      name: 'Prof. Meera Patel',
      position: 'Research & Innovation Head',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      bio: 'Leading cutting-edge research initiatives and innovation programs.',
      education: 'PhD from Caltech, MS from UC Berkeley',
      specialization: 'Electrical Engineering & Nanotechnology'
    }
  ];

  const values = [
    {
      icon: AcademicCapIcon,
      title: 'Academic Excellence',
      description: 'Committed to providing world-class education and fostering intellectual growth.',
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      icon: UserGroupIcon,
      title: 'Community Building',
      description: 'Creating strong bonds between students, alumni, and faculty across generations.',
      color: 'bg-green-50 text-green-600 border-green-200'
    },
    {
      icon: GlobeAltIcon,
      title: 'Global Impact',
      description: 'Preparing students to make meaningful contributions to society worldwide.',
      color: 'bg-purple-50 text-purple-600 border-purple-200'
    },
    {
      icon: HeartIcon,
      title: 'Ethical Leadership',
      description: 'Instilling strong moral values and ethical decision-making capabilities.',
      color: 'bg-red-50 text-red-600 border-red-200'
    }
  ];

  const achievements = [
    {
      title: 'Top Engineering College',
      description: 'Ranked #1 in Engineering Education Excellence for 5 consecutive years',
      year: '2019-2024',
      icon: '🏆'
    },
    {
      title: 'Research Innovation Award',
      description: 'National Award for Outstanding Research Contributions in Technology',
      year: '2023',
      icon: '🔬'
    },
    {
      title: 'Alumni Success Rate',
      description: '98% placement rate with average package of ₹15 LPA',
      year: '2024',
      icon: '💼'
    },
    {
      title: 'Global Partnerships',
      description: 'Strategic partnerships with 50+ international universities',
      year: '2024',
      icon: '🌍'
    },
    {
      title: 'Startup Incubation',
      description: 'Successfully incubated 500+ startups with $2B+ valuation',
      year: '2024',
      icon: '🚀'
    },
    {
      title: 'Social Impact',
      description: 'Alumni contributions to society worth ₹1000 crores annually',
      year: '2024',
      icon: '💝'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              About{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Alumni Hub
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              For over 75 years, we have been nurturing brilliant minds and creating leaders who shape the future.
              Our alumni network spans across 120 countries, making impact in every field imaginable.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <stat.icon className={`h-8 w-8 mx-auto mb-4 ${stat.color}`} />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Tabs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Foundation
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Built on strong principles and driven by a vision to create positive change in the world.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 p-2 rounded-2xl">
              {['mission', 'vision', 'values'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 capitalize ${activeTab === tab
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-blue-600'
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            {activeTab === 'mission' && (
              <div className="text-center">
                <BuildingOffice2Icon className="h-16 w-16 mx-auto mb-6 text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  To provide world-class technical education and foster innovation that addresses global challenges.
                  We are committed to nurturing ethical leaders who combine technical excellence with social responsibility,
                  creating sustainable solutions for a better tomorrow. Our mission extends beyond education to building
                  a lifelong community of learners, innovators, and change-makers.
                </p>
              </div>
            )}

            {activeTab === 'vision' && (
              <div className="text-center">
                <StarIcon className="h-16 w-16 mx-auto mb-6 text-purple-600" />
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Vision</h3>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  To be recognized globally as the premier institution for technical education and innovation,
                  where brilliant minds converge to solve humanity's greatest challenges. We envision a future where
                  our graduates lead technological advancement, drive sustainable development, and create positive
                  impact across industries and communities worldwide.
                </p>
              </div>
            )}

            {activeTab === 'values' && (
              <div>
                <div className="text-center mb-8">
                  <HeartIcon className="h-16 w-16 mx-auto mb-6 text-red-600" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {values.map((value, index) => (
                    <div key={index} className={`p-6 rounded-2xl border-2 ${value.color}`}>
                      <value.icon className="h-8 w-8 mb-4" />
                      <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
                      <p className="text-gray-600">{value.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey Through Time
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From humble beginnings to global recognition - a timeline of milestones and achievements.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 mb-3">{item.description}</p>
                      <div className="inline-block px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium">
                        {item.milestone}
                      </div>
                    </div>
                  </div>
                  <div className="relative z-10 flex items-center justify-center w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the visionary leaders who guide our institution towards excellence and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{leader.name}</h3>
                  <p className="text-blue-600 font-semibold mb-3">{leader.position}</p>
                  <p className="text-gray-600 text-sm mb-3">{leader.bio}</p>
                  <div className="border-t pt-3">
                    <p className="text-xs text-gray-500 mb-1">Education: {leader.education}</p>
                    <p className="text-xs text-blue-600 font-medium">Specialization: {leader.specialization}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Recognition & Achievements
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence has been recognized through numerous awards and achievements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <div className="text-sm text-blue-600 font-semibold mb-2">{achievement.year}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Be Part of Our Legacy
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join our thriving alumni community and continue the tradition of excellence.
            Together, we shape the future of technology and society.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Join Alumni Network
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;