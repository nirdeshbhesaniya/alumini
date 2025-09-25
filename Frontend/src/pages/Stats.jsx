import React, { useState } from 'react';
import {
  ChartBarIcon,
  UsersIcon,
  GlobeAltIcon,
  TrophyIcon,
  BuildingOffice2Icon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar
} from 'recharts';

const Stats = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('yearly');

  // Key Statistics
  const keyStats = [
    {
      title: 'Total Alumni',
      value: '52,847',
      change: '+8.5%',
      changeType: 'increase',
      icon: UsersIcon,
      color: 'blue',
      description: 'Active alumni network worldwide'
    },
    {
      title: 'Countries',
      value: '127',
      change: '+12',
      changeType: 'increase',
      icon: GlobeAltIcon,
      color: 'green',
      description: 'Countries with alumni presence'
    },
    {
      title: 'Average Package',
      value: '₹18.5 LPA',
      change: '+15.2%',
      changeType: 'increase',
      icon: CurrencyDollarIcon,
      color: 'purple',
      description: 'Average starting salary'
    },
    {
      title: 'Companies Founded',
      value: '2,347',
      change: '+234',
      changeType: 'increase',
      icon: BuildingOffice2Icon,
      color: 'orange',
      description: 'Startups by alumni'
    },
    {
      title: 'Research Publications',
      value: '15,692',
      change: '+1,847',
      changeType: 'increase',
      icon: AcademicCapIcon,
      color: 'indigo',
      description: 'Academic publications'
    },
    {
      title: 'Patents Filed',
      value: '3,421',
      change: '+387',
      changeType: 'increase',
      icon: TrophyIcon,
      color: 'pink',
      description: 'Innovation patents'
    },
    {
      title: 'Total Donations',
      value: '₹847 Cr',
      change: '+23.4%',
      changeType: 'increase',
      icon: CurrencyDollarIcon,
      color: 'emerald',
      description: 'Alumni contributions'
    },
    {
      title: 'Events Organized',
      value: '1,284',
      change: '+156',
      changeType: 'increase',
      icon: CalendarIcon,
      color: 'red',
      description: 'Alumni events this year'
    }
  ];

  // Alumni Growth Data
  const alumniGrowthData = [
    { year: '2019', total: 42000, graduates: 4200, international: 8400 },
    { year: '2020', total: 45500, graduates: 4800, international: 9100 },
    { year: '2021', total: 48200, graduates: 4500, international: 9600 },
    { year: '2022', total: 49800, graduates: 4900, international: 9960 },
    { year: '2023', total: 51200, graduates: 5100, international: 10240 },
    { year: '2024', total: 52847, graduates: 5200, international: 10569 }
  ];

  // Industry Distribution
  const industryData = [
    { name: 'Technology', value: 35, count: 18496, color: '#3B82F6' },
    { name: 'Finance', value: 18, count: 9512, color: '#10B981' },
    { name: 'Healthcare', value: 12, count: 6341, color: '#F59E0B' },
    { name: 'Manufacturing', value: 15, count: 7927, color: '#EF4444' },
    { name: 'Education', value: 8, count: 4228, color: '#8B5CF6' },
    { name: 'Consulting', value: 7, count: 3699, color: '#06B6D4' },
    { name: 'Others', value: 5, count: 2644, color: '#6B7280' }
  ];

  // Geographic Distribution
  const geographicData = [
    { region: 'India', count: 31708, percentage: 60 },
    { region: 'North America', count: 10569, percentage: 20 },
    { region: 'Europe', count: 5285, percentage: 10 },
    { region: 'Asia Pacific', count: 3171, percentage: 6 },
    { region: 'Middle East', count: 1585, percentage: 3 },
    { region: 'Others', count: 529, percentage: 1 }
  ];

  // Salary Trends
  const salaryTrendsData = [
    { year: '2019', fresher: 12.5, experienced: 28.5 },
    { year: '2020', fresher: 13.2, experienced: 31.2 },
    { year: '2021', fresher: 14.8, experienced: 34.6 },
    { year: '2022', fresher: 16.2, experienced: 38.9 },
    { year: '2023', fresher: 17.1, experienced: 42.3 },
    { year: '2024', fresher: 18.5, experienced: 45.7 }
  ];

  // Company Valuations
  const companyValuationData = [
    { category: 'Unicorns (>$1B)', count: 12, totalValue: 45.7 },
    { category: 'High Growth ($100M-1B)', count: 87, totalValue: 23.4 },
    { category: 'Series B+ ($10M-100M)', count: 234, totalValue: 8.9 },
    { category: 'Early Stage (<$10M)', count: 567, totalValue: 2.1 }
  ];

  // Achievement Timeline
  const achievementsData = [
    { month: 'Jan', patents: 45, publications: 178, startups: 23 },
    { month: 'Feb', patents: 52, publications: 165, startups: 31 },
    { month: 'Mar', patents: 38, publications: 192, startups: 28 },
    { month: 'Apr', patents: 61, publications: 203, startups: 35 },
    { month: 'May', patents: 47, publications: 187, startups: 29 },
    { month: 'Jun', patents: 55, publications: 221, startups: 42 },
    { month: 'Jul', patents: 49, publications: 198, startups: 38 },
    { month: 'Aug', patents: 58, publications: 234, startups: 41 },
    { month: 'Sep', patents: 51, publications: 212, startups: 33 }
  ];

  const colorMap = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', icon: 'text-blue-600' },
    green: { bg: 'bg-green-50', text: 'text-green-600', icon: 'text-green-600' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', icon: 'text-purple-600' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', icon: 'text-orange-600' },
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', icon: 'text-indigo-600' },
    pink: { bg: 'bg-pink-50', text: 'text-pink-600', icon: 'text-pink-600' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: 'text-emerald-600' },
    red: { bg: 'bg-red-50', text: 'text-red-600', icon: 'text-red-600' }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-800">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.dataKey}: ${entry.value.toLocaleString()}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <ChartBarIcon className="w-16 h-16 mx-auto mb-6 text-blue-500" />
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Alumni{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Statistics
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Dive deep into comprehensive data and insights about our thriving alumni community.
              Track our collective growth, achievements, and global impact.
            </p>
          </div>

          {/* Time Filter */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-2xl p-2 shadow-lg">
              {['monthly', 'yearly', 'all-time'].map((timeframe) => (
                <button
                  key={timeframe}
                  onClick={() => setSelectedTimeframe(timeframe)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 capitalize ${selectedTimeframe === timeframe
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-blue-600'
                    }`}
                >
                  {timeframe.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Metrics</h2>
            <p className="text-gray-600">Real-time statistics showcasing our alumni network's growth and impact</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyStats.map((stat, index) => {
              const colors = colorMap[stat.color];
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${colors.bg} p-3 rounded-lg`}>
                      <stat.icon className={`h-6 w-6 ${colors.icon}`} />
                    </div>
                    <div className={`flex items-center text-sm font-medium ${stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                      }`}>
                      {stat.changeType === 'increase' ? (
                        <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
                      ) : (
                        <ArrowTrendingDownIcon className="w-4 h-4 mr-1" />
                      )}
                      {stat.change}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-gray-600 mb-2">{stat.title}</div>
                  <div className="text-xs text-gray-500">{stat.description}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alumni Growth Chart */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Alumni Network Growth</h2>
            <p className="text-gray-600">Year-over-year growth in alumni registrations and international presence</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={alumniGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="year" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="total"
                  stackId="1"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.3}
                  name="Total Alumni"
                />
                <Area
                  type="monotone"
                  dataKey="international"
                  stackId="2"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.3}
                  name="International"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Industry and Geographic Distribution */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Industry Distribution */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Industry Distribution</h3>
              <div className="flex items-center justify-center mb-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={industryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                      labelLine={false}
                    >
                      {industryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {industryData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="font-medium text-gray-900">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">{item.count.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">{item.value}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Geographic Distribution */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Geographic Distribution</h3>
              <div className="space-y-4">
                {geographicData.map((region, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{region.region}</span>
                      <span className="text-sm text-gray-500">{region.count.toLocaleString()} ({region.percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                        style={{ width: `${region.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">127 Countries</div>
                  <div className="text-sm text-blue-800">Global Alumni Presence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Salary Trends */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Salary Trends</h2>
            <p className="text-gray-600">Average salary progression for fresh graduates and experienced professionals</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={salaryTrendsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="year" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="fresher"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  name="Fresh Graduates (LPA)"
                />
                <Line
                  type="monotone"
                  dataKey="experienced"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                  name="Experienced (5+ years) (LPA)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">2024 Achievements Timeline</h2>
            <p className="text-gray-600">Monthly breakdown of patents, publications, and startup launches</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={achievementsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="publications" fill="#3B82F6" radius={[2, 2, 0, 0]} name="Publications" />
                <Bar dataKey="patents" fill="#10B981" radius={[2, 2, 0, 0]} name="Patents" />
                <Bar dataKey="startups" fill="#F59E0B" radius={[2, 2, 0, 0]} name="Startups" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Company Valuations */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Alumni-Founded Companies</h2>
            <p className="text-gray-600">Valuation breakdown of companies founded by our alumni</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyValuationData.map((category, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">{category.count}</div>
                <div className="text-sm font-medium text-gray-900 mb-3">{category.category}</div>
                <div className="text-lg font-bold text-green-600">${category.totalValue}B</div>
                <div className="text-xs text-gray-500 mt-1">Total Valuation</div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white rounded-2xl shadow-lg p-8 inline-block">
              <div className="text-4xl font-bold text-purple-600 mb-2">$80.1B</div>
              <div className="text-lg font-medium text-gray-900 mb-2">Total Portfolio Value</div>
              <div className="text-sm text-gray-600">Combined valuation of all alumni companies</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Be Part of These Statistics
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join our thriving alumni network and contribute to our collective success story.
            Update your profile and help us track your achievements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Update My Profile
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105">
              Download Report
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Stats;