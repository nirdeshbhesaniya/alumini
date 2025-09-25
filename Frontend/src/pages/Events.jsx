import React, { useState } from 'react';
import {
  CalendarIcon,
  MapPinIcon,
  UserGroupIcon,
  ClockIcon,
  TagIcon,
  StarIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const categories = [
    { id: 'all', name: 'All Events', count: 24 },
    { id: 'networking', name: 'Networking', count: 8 },
    { id: 'career', name: 'Career Fair', count: 6 },
    { id: 'workshop', name: 'Workshops', count: 5 },
    { id: 'social', name: 'Social Events', count: 3 },
    { id: 'reunion', name: 'Reunions', count: 2 }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Annual Tech Summit 2024',
      description: 'Join industry leaders and innovators for the biggest tech conference of the year. Featuring keynotes, workshops, and networking opportunities.',
      date: '2024-10-15',
      time: '9:00 AM - 6:00 PM',
      location: 'Main Auditorium, College Campus',
      category: 'networking',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
      attendees: 500,
      price: 'Free',
      organizer: 'Alumni Association',
      tags: ['Technology', 'Innovation', 'Networking'],
      status: 'upcoming',
      featured: true,
      speakers: ['Dr. Sarah Chen - Google', 'Rajesh Kumar - Microsoft', 'Priya Sharma - Amazon']
    },
    {
      id: 2,
      title: 'Career Guidance Workshop',
      description: 'Get expert advice on career planning, resume building, and interview preparation from industry professionals.',
      date: '2024-10-22',
      time: '2:00 PM - 5:00 PM',
      location: 'Conference Hall B',
      category: 'career',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      attendees: 150,
      price: '₹500',
      organizer: 'Career Development Cell',
      tags: ['Career', 'Professional Development', 'Skills'],
      status: 'upcoming',
      featured: false
    },
    {
      id: 3,
      title: 'AI & Machine Learning Bootcamp',
      description: 'Intensive 3-day bootcamp covering latest trends in AI/ML with hands-on projects and industry case studies.',
      date: '2024-11-05',
      time: '10:00 AM - 4:00 PM',
      location: 'Computer Science Building',
      category: 'workshop',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop',
      attendees: 100,
      price: '₹2000',
      organizer: 'CS Department',
      tags: ['AI', 'Machine Learning', 'Technology'],
      status: 'upcoming',
      featured: true
    },
    {
      id: 4,
      title: 'Alumni Cricket Tournament',
      description: 'Annual cricket tournament bringing together alumni from different batches for a day of fun and competition.',
      date: '2024-11-12',
      time: '8:00 AM - 6:00 PM',
      location: 'College Sports Ground',
      category: 'social',
      image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&h=400&fit=crop',
      attendees: 200,
      price: '₹300',
      organizer: 'Sports Committee',
      tags: ['Sports', 'Recreation', 'Team Building'],
      status: 'upcoming',
      featured: false
    },
    {
      id: 5,
      title: 'Entrepreneurship Masterclass',
      description: 'Learn from successful alumni entrepreneurs about building startups, raising funds, and scaling businesses.',
      date: '2024-11-20',
      time: '11:00 AM - 3:00 PM',
      location: 'Innovation Hub',
      category: 'workshop',
      image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=600&h=400&fit=crop',
      attendees: 80,
      price: '₹1500',
      organizer: 'Entrepreneurship Cell',
      tags: ['Entrepreneurship', 'Startup', 'Business'],
      status: 'upcoming',
      featured: true
    },
    {
      id: 6,
      title: 'Class of 2019 - 5 Year Reunion',
      description: 'Celebrate 5 years since graduation with your batchmates. Dinner, awards, and memories to cherish.',
      date: '2024-12-01',
      time: '7:00 PM - 11:00 PM',
      location: 'Grand Ballroom, Hotel Meridian',
      category: 'reunion',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop',
      attendees: 120,
      price: '₹3000',
      organizer: 'Class of 2019 Committee',
      tags: ['Reunion', 'Celebration', 'Networking'],
      status: 'upcoming',
      featured: false
    }
  ];

  const pastEvents = [
    {
      id: 7,
      title: 'Women in Tech Conference 2024',
      description: 'Empowering women in technology with inspiring talks and networking sessions.',
      date: '2024-09-15',
      attendees: 300,
      image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&h=400&fit=crop',
      category: 'networking',
      status: 'completed',
      rating: 4.8
    },
    {
      id: 8,
      title: 'Data Science Workshop Series',
      description: 'Comprehensive workshop series covering data analysis, visualization, and predictive modeling.',
      date: '2024-08-20',
      attendees: 150,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      category: 'workshop',
      status: 'completed',
      rating: 4.6
    }
  ];

  const filteredEvents = upcomingEvents.filter(event => {
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const EventCard = ({ event, isPast = false }) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative">
        <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
        {event.featured && !isPast && (
          <div className="absolute top-4 left-4">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
              <StarIcon className="w-3 h-3 mr-1" />
              Featured
            </span>
          </div>
        )}
        {isPast && (
          <div className="absolute top-4 right-4">
            <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
              ★ {event.rating}
            </span>
          </div>
        )}
        <div className="absolute bottom-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${event.category === 'networking' ? 'bg-blue-500 text-white' :
              event.category === 'career' ? 'bg-green-500 text-white' :
                event.category === 'workshop' ? 'bg-purple-500 text-white' :
                  event.category === 'social' ? 'bg-pink-500 text-white' :
                    'bg-indigo-500 text-white'
            }`}>
            {event.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <CalendarIcon className="w-4 h-4 mr-2" />
            {new Date(event.date).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </div>
          {event.time && (
            <div className="flex items-center text-sm text-gray-500">
              <ClockIcon className="w-4 h-4 mr-2" />
              {event.time}
            </div>
          )}
          {event.location && (
            <div className="flex items-center text-sm text-gray-500">
              <MapPinIcon className="w-4 h-4 mr-2" />
              {event.location}
            </div>
          )}
          <div className="flex items-center text-sm text-gray-500">
            <UserGroupIcon className="w-4 h-4 mr-2" />
            {event.attendees} attendees
          </div>
        </div>

        {event.tags && (
          <div className="flex flex-wrap gap-2 mb-4">
            {event.tags.map((tag, index) => (
              <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between">
          {!isPast && event.price && (
            <div className="text-lg font-bold text-green-600">{event.price}</div>
          )}
          <button
            onClick={() => setSelectedEvent(event)}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 flex items-center"
          >
            {isPast ? 'View Details' : 'Register Now'}
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Alumni{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Events
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Connect, learn, and grow with fellow alumni through our diverse range of events.
            From professional networking to social gatherings, there's something for everyone.
          </p>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <FunnelIcon className="w-5 h-5 text-gray-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name} ({category.count})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${selectedCategory === category.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md'
                    }`}
                >
                  {category.name}
                  <span className="ml-2 text-sm opacity-75">({category.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Upcoming Events</h2>
              <p className="text-gray-600">Don't miss these exciting opportunities to connect and learn</p>
            </div>
            <div className="text-sm text-gray-500">
              {filteredEvents.length} events found
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📅</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Past Events</h2>
          <p className="text-gray-600 text-center mb-12">Relive the memories from our successful events</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pastEvents.map(event => (
              <EventCard key={event.id} event={event} isPast={true} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Want to Organize an Event?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Have an idea for an alumni event? We'd love to help you bring your vision to life
            and create meaningful connections within our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Propose an Event
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105">
              Contact Event Team
            </button>
          </div>
        </div>
      </section>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="relative">
              <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-64 object-cover rounded-t-2xl" />
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 text-gray-600 hover:text-gray-900"
              >
                ✕
              </button>
            </div>
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedEvent.title}</h2>
              <p className="text-gray-600 mb-6">{selectedEvent.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    {new Date(selectedEvent.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <ClockIcon className="w-4 h-4 mr-2" />
                    {selectedEvent.time}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPinIcon className="w-4 h-4 mr-2" />
                    {selectedEvent.location}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <UserGroupIcon className="w-4 h-4 mr-2" />
                    {selectedEvent.attendees} attendees
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <TagIcon className="w-4 h-4 mr-2" />
                    {selectedEvent.organizer}
                  </div>
                  {selectedEvent.price && (
                    <div className="text-lg font-bold text-green-600">
                      Price: {selectedEvent.price}
                    </div>
                  )}
                </div>
              </div>

              {selectedEvent.speakers && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Featured Speakers:</h3>
                  <ul className="list-disc list-inside text-gray-600 text-sm">
                    {selectedEvent.speakers.map((speaker, index) => (
                      <li key={index}>{speaker}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex gap-4">
                <button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300">
                  Register Now
                </button>
                <button className="px-6 py-3 border border-gray-300 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300">
                  Add to Calendar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
