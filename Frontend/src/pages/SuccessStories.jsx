import React, { useState } from 'react';
import {
  TrophyIcon,
  BuildingOffice2Icon,
  GlobeAltIcon,
  HeartIcon,
  StarIcon,
  ArrowRightIcon,
  PlayIcon,
  ChatBubbleBottomCenterTextIcon
} from '@heroicons/react/24/outline';

const SuccessStories = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStory, setSelectedStory] = useState(null);

  const categories = [
    { id: 'all', name: 'All Stories', count: 48 },
    { id: 'entrepreneur', name: 'Entrepreneurs', count: 15 },
    { id: 'corporate', name: 'Corporate Leaders', count: 12 },
    { id: 'researcher', name: 'Researchers', count: 8 },
    { id: 'social', name: 'Social Impact', count: 7 },
    { id: 'innovator', name: 'Innovators', count: 6 }
  ];

  const successStories = [
    {
      id: 1,
      name: 'Priya Sharma',
      batch: 'Class of 2015',
      title: 'Co-Founder & CEO, TechnoVision AI',
      company: 'TechnoVision AI',
      category: 'entrepreneur',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b68886c5?w=400&h=400&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=400&fit=crop',
      achievement: 'Built a $500M AI startup revolutionizing healthcare diagnostics',
      story: 'After graduating with a degree in Computer Science, Priya started her career at Google. However, her true passion lay in solving healthcare problems using AI. In 2019, she co-founded TechnoVision AI, which has now raised $50M in funding and serves over 1000 hospitals globally. Her AI-powered diagnostic tool has helped detect cancer 40% earlier than traditional methods.',
      impact: '1M+ patients diagnosed',
      awards: ['Forbes 30 Under 30', 'MIT Technology Review Innovator', 'Healthcare Innovation Award'],
      quote: 'The foundation I got from our college gave me the confidence to dream big and the skills to make those dreams reality.',
      videoUrl: 'https://example.com/video1',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/priyasharma',
        twitter: 'https://twitter.com/priyasharma'
      }
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      batch: 'Class of 2012',
      title: 'Senior Vice President, Microsoft',
      company: 'Microsoft Corporation',
      category: 'corporate',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop',
      achievement: 'Leading Azure Cloud Platform serving millions of customers worldwide',
      story: 'Rajesh joined Microsoft as a software engineer right after graduation and has been instrumental in building the Azure cloud platform. He now leads a team of 500+ engineers and has been recognized for his contributions to cloud computing and distributed systems. Under his leadership, Azure has grown to become the second-largest cloud platform globally.',
      impact: '50M+ Azure users',
      awards: ['Microsoft Technical Fellow', 'IEEE Cloud Computing Excellence Award', 'ACM Distinguished Scientist'],
      quote: 'The problem-solving mindset and technical rigor I learned in college became the cornerstone of my career at Microsoft.',
      videoUrl: 'https://example.com/video2',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/rajeshkumar',
        twitter: 'https://twitter.com/rajeshkumar'
      }
    },
    {
      id: 3,
      name: 'Dr. Anita Verma',
      batch: 'Class of 2010',
      title: 'Principal Research Scientist, MIT',
      company: 'Massachusetts Institute of Technology',
      category: 'researcher',
      image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=400&fit=crop',
      achievement: 'Pioneering research in quantum computing with 50+ publications',
      story: 'Dr. Anita Verma completed her PhD from MIT and stayed on as a faculty member. Her groundbreaking research in quantum algorithms has been published in Nature, Science, and other top journals. She recently led a team that achieved a major breakthrough in quantum error correction, bringing us closer to practical quantum computers.',
      impact: '50+ research publications',
      awards: ['National Science Foundation CAREER Award', 'IEEE Quantum Computing Award', 'MIT Technology Review Innovator'],
      quote: 'The analytical thinking and research methodology I learned shaped my approach to solving complex quantum computing challenges.',
      videoUrl: 'https://example.com/video3',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/anitaverma'
      }
    },
    {
      id: 4,
      name: 'Vikram Singh',
      batch: 'Class of 2014',
      title: 'Founder, EduBridge Foundation',
      company: 'EduBridge Foundation',
      category: 'social',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=400&fit=crop',
      achievement: 'Providing free education to 100,000+ underprivileged children',
      story: 'After working in the tech industry for 3 years, Vikram felt called to address educational inequality in India. He founded EduBridge Foundation, which has built 200+ digital classrooms in rural areas and trained 5,000+ teachers. His innovative approach combines technology with traditional teaching methods to make quality education accessible to all.',
      impact: '100K+ children educated',
      awards: ['UN Sustainable Development Goals Award', 'India Social Impact Award', 'Ashoka Fellow'],
      quote: 'Education is the most powerful weapon to change the world. Our college taught me that with great knowledge comes great responsibility.',
      videoUrl: 'https://example.com/video4',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/vikramsingh'
      }
    },
    {
      id: 5,
      name: 'Meera Patel',
      batch: 'Class of 2016',
      title: 'Head of Product, Tesla',
      company: 'Tesla Inc.',
      category: 'innovator',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=800&h=400&fit=crop',
      achievement: 'Leading autonomous driving technology development at Tesla',
      story: 'Meera joined Tesla as a software engineer and quickly rose through the ranks due to her innovative approach to autonomous vehicle technology. She now leads the product development for Tesla\'s Full Self-Driving capability and has multiple patents in machine learning and computer vision. Her work is shaping the future of transportation.',
      impact: '2M+ Tesla vehicles',
      awards: ['Women in Tech Leadership Award', 'Automotive Innovation Excellence', 'IEEE Intelligent Transportation Award'],
      quote: 'The interdisciplinary education I received gave me the ability to see connections between different fields, which is crucial in autonomous vehicle development.',
      videoUrl: 'https://example.com/video5',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/meerapatel',
        twitter: 'https://twitter.com/meerapatel'
      }
    },
    {
      id: 6,
      name: 'Arjun Reddy',
      batch: 'Class of 2013',
      title: 'Founder & CEO, GreenTech Solutions',
      company: 'GreenTech Solutions',
      category: 'entrepreneur',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop',
      achievement: 'Building sustainable technology solutions for climate change',
      story: 'Arjun combined his engineering background with his passion for environmental sustainability to create GreenTech Solutions. The company has developed revolutionary solar panel technology that is 30% more efficient than traditional panels. His startup has attracted $100M in funding and is now expanding globally.',
      impact: '500MW+ clean energy',
      awards: ['Clean Energy Innovation Award', 'Entrepreneur of the Year', 'Green Business Leadership'],
      quote: 'Our college taught me to think systematically about complex problems, which is exactly what climate change demands.',
      videoUrl: 'https://example.com/video6',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/arjunreddy'
      }
    }
  ];

  const filteredStories = successStories.filter(story =>
    selectedCategory === 'all' || story.category === selectedCategory
  );

  const StoryCard = ({ story }) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={story.coverImage}
          alt={story.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-xl mb-1">{story.name}</h3>
          <p className="text-white/90 text-sm">{story.batch} • {story.title}</p>
        </div>
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${story.category === 'entrepreneur' ? 'bg-purple-500' :
              story.category === 'corporate' ? 'bg-blue-500' :
                story.category === 'researcher' ? 'bg-green-500' :
                  story.category === 'social' ? 'bg-red-500' :
                    'bg-yellow-500'
            }`}>
            {story.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <img
            src={story.image}
            alt={story.name}
            className="w-12 h-12 rounded-full border-2 border-gray-200"
          />
          <div>
            <p className="font-semibold text-gray-900">{story.company}</p>
            <p className="text-sm text-gray-500">{story.impact}</p>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{story.achievement}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {story.awards.slice(0, 1).map((award, index) => (
              <span key={index} className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-md text-xs font-medium">
                <TrophyIcon className="w-3 h-3 inline mr-1" />
                Award Winner
              </span>
            ))}
          </div>
          <button
            onClick={() => setSelectedStory(story)}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 flex items-center text-sm"
          >
            Read Story
            <ArrowRightIcon className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <TrophyIcon className="w-16 h-16 mx-auto mb-6 text-yellow-500" />
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Success{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Stories
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover inspiring journeys of our alumni who are making a difference across the globe.
              Their stories showcase the power of education, innovation, and determination.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-purple-600">500+</div>
              <div className="text-sm text-gray-600">Success Stories</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-blue-600">100+</div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-green-600">$50B+</div>
              <div className="text-sm text-gray-600">Companies Led</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-red-600">1M+</div>
              <div className="text-sm text-gray-600">Lives Impacted</div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${selectedCategory === category.id
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md'
                  }`}
              >
                {category.name}
                <span className="ml-2 text-sm opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet some of our most accomplished alumni who are leading innovation and creating impact worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStories.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Collective Impact</h2>
          <p className="text-xl text-purple-100 mb-12 max-w-3xl mx-auto">
            Together, our alumni are creating waves of positive change across industries and communities worldwide.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <BuildingOffice2Icon className="w-12 h-12 mx-auto mb-4 text-white" />
              <h3 className="text-2xl font-bold mb-2">2,000+</h3>
              <p className="text-purple-100">Companies Founded</p>
              <p className="text-sm text-purple-200 mt-2">Creating millions of jobs globally</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <GlobeAltIcon className="w-12 h-12 mx-auto mb-4 text-white" />
              <h3 className="text-2xl font-bold mb-2">500M+</h3>
              <p className="text-purple-100">People Served</p>
              <p className="text-sm text-purple-200 mt-2">Through products and services</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <HeartIcon className="w-12 h-12 mx-auto mb-4 text-white" />
              <h3 className="text-2xl font-bold mb-2">₹5,000Cr+</h3>
              <p className="text-purple-100">Social Contributions</p>
              <p className="text-sm text-purple-200 mt-2">Donated to various causes</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Share Your Success Story
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Have you achieved something remarkable? Inspire future generations by sharing your journey
            and the impact you're making in your field.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Submit Your Story
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-50 transition-all duration-300 transform hover:scale-105">
              Nominate Someone
            </button>
          </div>
        </div>
      </section>

      {/* Story Detail Modal */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-screen overflow-y-auto">
            <div className="relative">
              <img
                src={selectedStory.coverImage}
                alt={selectedStory.name}
                className="w-full h-64 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedStory(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 text-gray-600 hover:text-gray-900 shadow-lg"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6">
                <div className="flex items-center space-x-4">
                  <img
                    src={selectedStory.image}
                    alt={selectedStory.name}
                    className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                  />
                  <div className="text-white">
                    <h2 className="text-2xl font-bold">{selectedStory.name}</h2>
                    <p className="text-white/90">{selectedStory.batch}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedStory.title}</h3>
                  <p className="text-purple-600 font-semibold mb-4">{selectedStory.company}</p>

                  <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-6">
                    <ChatBubbleBottomCenterTextIcon className="w-6 h-6 text-purple-500 mb-2" />
                    <p className="text-purple-800 italic">"{selectedStory.quote}"</p>
                  </div>

                  <h4 className="font-semibold text-gray-900 mb-3">Their Journey</h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">{selectedStory.story}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedStory.awards.map((award, index) => (
                      <span key={index} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                        <TrophyIcon className="w-3 h-3 inline mr-1" />
                        {award}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Key Achievement</h4>
                    <p className="text-gray-600 text-sm mb-4">{selectedStory.achievement}</p>
                    <div className="text-2xl font-bold text-purple-600">{selectedStory.impact}</div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Connect</h4>
                    <div className="space-y-2">
                      {selectedStory.socialLinks.linkedin && (
                        <a href={selectedStory.socialLinks.linkedin} className="block text-blue-600 hover:text-blue-800 text-sm">
                          LinkedIn Profile →
                        </a>
                      )}
                      {selectedStory.socialLinks.twitter && (
                        <a href={selectedStory.socialLinks.twitter} className="block text-blue-600 hover:text-blue-800 text-sm">
                          Twitter Profile →
                        </a>
                      )}
                    </div>
                  </div>

                  {selectedStory.videoUrl && (
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Watch Interview</h4>
                      <button className="flex items-center text-purple-600 hover:text-purple-800 font-medium">
                        <PlayIcon className="w-5 h-5 mr-2" />
                        Play Video
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuccessStories;