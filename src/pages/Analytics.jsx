import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { loadCSV, generateUserProfiles, generateUserSessions, generateAnalyticsData } from '../utils/dataLoader';

const Analytics = () => {
  const [users, setUsers] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [analyticsData, setAnalyticsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const usersData = await loadCSV('/user_data.csv');
      const profilesData = generateUserProfiles(usersData);
      const sessionsData = generateUserSessions(usersData);
      const analytics = generateAnalyticsData(usersData, sessionsData);

      setUsers(usersData);
      setProfiles(profilesData);
      setSessions(sessionsData);
      setAnalyticsData(analytics);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  // Calculate metrics
  const totalUsers = users.length;
  const deletedUsers = users.filter((u) => u.status === 'Deleted').length;
  const deletedPercentage = ((deletedUsers / totalUsers) * 100).toFixed(2);

  const totalSessionTime = sessions.reduce((sum, s) => sum + parseInt(s.duration_minutes || 0), 0);
  const avgSessionDuration = (totalSessionTime / sessions.length).toFixed(2);

  // Prepare data for charts
  // Daily Active Users (sample last 30 days)
  const recentAnalytics = analyticsData.slice(-30);

  // New vs Returning Users
  const statusData = [
    { name: 'New', value: users.filter((u) => u.status === 'New').length },
    { name: 'Returning', value: users.filter((u) => u.status === 'Returning').length },
    { name: 'Deleted', value: deletedUsers },
  ];

  // App Version Distribution
  const appVersionCounts = {};
  profiles.forEach((profile) => {
    appVersionCounts[profile.app_version] = (appVersionCounts[profile.app_version] || 0) + 1;
  });
  const appVersionData = Object.keys(appVersionCounts).map((version) => ({
    version,
    users: appVersionCounts[version],
  }));

  const COLORS = ['#10b981', '#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6'];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
        Analytics Dashboard
      </h1>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase opacity-90">Total Users</p>
              <p className="text-4xl font-bold mt-2">{totalUsers}</p>
            </div>
            <div className="text-5xl opacity-80">👥</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase opacity-90">Avg Session Duration</p>
              <p className="text-4xl font-bold mt-2">{avgSessionDuration} min</p>
            </div>
            <div className="text-5xl opacity-80">⏱️</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase opacity-90">Deleted Users</p>
              <p className="text-4xl font-bold mt-2">{deletedPercentage}%</p>
              <p className="text-sm opacity-90 mt-1">({deletedUsers} users)</p>
            </div>
            <div className="text-5xl opacity-80">🗑️</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="space-y-8">
        {/* Daily Active Users - Line Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Daily Active Users (Last 30 Days)
          </h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={recentAnalytics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                stroke="#6b7280"
              />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                labelFormatter={(date) => new Date(date).toLocaleDateString()}
                contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="daily_active_users" 
                stroke="#646cff" 
                strokeWidth={3}
                name="Active Users"
                dot={{ fill: '#646cff', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* New vs Returning Users - Pie Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              User Status Distribution
            </h2>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {statusData.map((item, index) => (
                <div key={item.name} className="p-2">
                  <div className="flex items-center justify-center mb-1">
                    <div 
                      className="w-4 h-4 rounded mr-2" 
                      style={{ backgroundColor: COLORS[index] }}
                    />
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {item.name}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* App Version Distribution - Bar Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              App Version Distribution
            </h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={appVersionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="version" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Legend />
                <Bar dataKey="users" fill="#646cff" name="Number of Users" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

