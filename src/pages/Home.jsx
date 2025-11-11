import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '👥',
      title: 'Users Management',
      description: 'View, search, and filter all users. Sort by join time and track user status.',
      link: '/users',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Visualize user data with interactive charts and key performance metrics.',
      link: '/analytics',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: '🔍',
      title: 'User Details',
      description: 'Deep dive into individual user profiles with comprehensive information.',
      link: '/users',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: '⏱️',
      title: 'Session Tracking',
      description: 'Monitor user sessions, duration, devices, and activity patterns.',
      link: '/users',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
            User Analytics Tool
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Comprehensive analytics platform for tracking users, sessions, and engagement metrics with beautiful visualizations.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => navigate('/users')}
              className="px-8 py-4 bg-gradient-to-r from-primary to-primary-hover text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              View Users →
            </button>
            <button
              onClick={() => navigate('/analytics')}
              className="px-8 py-4 bg-white dark:bg-gray-800 text-primary border-2 border-primary rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Analytics Dashboard
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group"
            >
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Platform Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-gray-600 dark:text-gray-400">Users Tracked</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">Real-time</div>
              <div className="text-gray-600 dark:text-gray-400">Data Updates</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">Multiple</div>
              <div className="text-gray-600 dark:text-gray-400">Visualizations</div>
            </div>
          </div>
        </div>

        {/* Features List */}
        <div className="bg-gradient-to-r from-primary to-primary-hover rounded-2xl shadow-2xl p-8 text-white">
          <h2 className="text-3xl font-bold text-center mb-8">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">✅</span>
              <div>
                <h4 className="font-semibold mb-1">Advanced Filtering</h4>
                <p className="text-sm opacity-90">Filter by status, device, and more</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl">✅</span>
              <div>
                <h4 className="font-semibold mb-1">Real-time Search</h4>
                <p className="text-sm opacity-90">Instant search across all data</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl">✅</span>
              <div>
                <h4 className="font-semibold mb-1">Interactive Charts</h4>
                <p className="text-sm opacity-90">Beautiful data visualizations</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl">✅</span>
              <div>
                <h4 className="font-semibold mb-1">Responsive Design</h4>
                <p className="text-sm opacity-90">Works on all devices</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl">✅</span>
              <div>
                <h4 className="font-semibold mb-1">Session Tracking</h4>
                <p className="text-sm opacity-90">Monitor user activity patterns</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-2xl">✅</span>
              <div>
                <h4 className="font-semibold mb-1">Dark Mode Support</h4>
                <p className="text-sm opacity-90">Automatic theme detection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

