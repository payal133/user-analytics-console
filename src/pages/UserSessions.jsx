import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import Table from '../components/Table';
import FilterBar from '../components/FilterBar';
import { loadCSV, generateUserSessions } from '../utils/dataLoader';
import { saveToLocalStorage, getFromLocalStorage } from '../utils/storage';
import { exportToCSV } from '../utils/exportCSV';

const UserSessions = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [sessions, setSessions] = useState([]);
  
  // Load filters from localStorage
  const [deviceFilter, setDeviceFilter] = useState(() => 
    getFromLocalStorage(`filter_sessions_${id}_device`, '')
  );
  const [sortOrder, setSortOrder] = useState(() => 
    getFromLocalStorage(`filter_sessions_${id}_sort`, 'desc')
  );
  const [loading, setLoading] = useState(true);

  // Save filters to localStorage
  useEffect(() => {
    saveToLocalStorage(`filter_sessions_${id}_device`, deviceFilter);
  }, [deviceFilter, id]);

  useEffect(() => {
    saveToLocalStorage(`filter_sessions_${id}_sort`, sortOrder);
  }, [sortOrder, id]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const usersData = await loadCSV('/user_data.csv');
      const foundUser = usersData.find((u) => u.user_id === id);
      
      if (foundUser) {
        setUser(foundUser);
        const allSessions = generateUserSessions(usersData);
        const userSessions = allSessions.filter((s) => s.user_id === id);
        setSessions(userSessions);
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  const filteredAndSortedSessions = useMemo(() => {
    let result = [...sessions];

    // Apply device filter
    if (deviceFilter) {
      result = result.filter((session) => session.device === deviceFilter);
    }

    // Sort by duration
    result.sort((a, b) => {
      const durationA = parseInt(a.duration_minutes);
      const durationB = parseInt(b.duration_minutes);
      return sortOrder === 'asc' ? durationA - durationB : durationB - durationA;
    });

    return result;
  }, [sessions, deviceFilter, sortOrder]);

  const uniqueDevices = [...new Set(sessions.map((s) => s.device))];

  const totalDuration = sessions.reduce(
    (sum, s) => sum + parseInt(s.duration_minutes),
    0
  );
  const avgDuration = sessions.length > 0 ? (totalDuration / sessions.length).toFixed(2) : 0;

  const handleExportCSV = () => {
    const dataToExport = filteredAndSortedSessions.map(session => ({
      'Session ID': session.session_id,
      'User ID': session.user_id,
      'Session Start': session.session_start,
      'Duration (minutes)': session.duration_minutes,
      'Device': session.device,
      'Entry Screen': session.entry_screen,
      'Exit Screen': session.exit_screen,
    }));
    exportToCSV(dataToExport, `user_${id}_sessions_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleClearFilters = () => {
    setDeviceFilter('');
    setSortOrder('desc');
  };

  const columns = [
    { key: 'session_id', label: 'Session ID' },
    {
      key: 'session_start',
      label: 'Session Start',
      render: (value) => new Date(value).toLocaleString(),
    },
    {
      key: 'duration_minutes',
      label: 'Duration (min)',
      render: (value) => (
        <span className="font-semibold text-primary">{value}</span>
      ),
    },
    { key: 'device', label: 'Device' },
    {
      key: 'entry_screen',
      label: 'Entry Screen',
      render: (value) => (
        <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded text-xs font-semibold">
          {value}
        </span>
      ),
    },
    {
      key: 'exit_screen',
      label: 'Exit Screen',
      render: (value) => (
        <span className="px-2 py-1 bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 rounded text-xs font-semibold">
          {value}
        </span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
          <h2 className="text-2xl font-bold text-red-800 dark:text-red-200 mb-4">
            User Not Found
          </h2>
          <p className="text-red-600 dark:text-red-300 mb-4">
            User ID "{id}" does not exist.
          </p>
          <Link
            to="/users"
            className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
          >
            Back to Users List
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <Link
          to={`/user/${id}`}
          className="inline-flex items-center text-primary hover:text-primary-hover font-medium"
        >
          ← Back to User Details
        </Link>
        <Link
          to="/users"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
        >
          ← Back to Users List
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-6">
        <div className="bg-gradient-to-r from-primary to-primary-hover px-6 py-4">
          <h1 className="text-3xl font-bold text-white">
            Sessions for {user.name} ({user.user_id})
          </h1>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-xl">
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase">
                Total Sessions
              </p>
              <p className="text-3xl font-bold text-blue-900 dark:text-blue-200 mt-2">
                {sessions.length}
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-xl">
              <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase">
                Total Time
              </p>
              <p className="text-3xl font-bold text-purple-900 dark:text-purple-200 mt-2">
                {totalDuration} min
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-xl">
              <p className="text-sm font-semibold text-green-600 dark:text-green-400 uppercase">
                Avg Duration
              </p>
              <p className="text-3xl font-bold text-green-900 dark:text-green-200 mt-2">
                {avgDuration} min
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FilterBar
            label="Filter by Device"
            options={uniqueDevices}
            value={deviceFilter}
            onChange={setDeviceFilter}
          />

          <div className="flex flex-col mb-4">
            <label className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Sort by Duration
            </label>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors duration-300 font-medium"
            >
              {sortOrder === 'asc' ? '⏱️ Shortest First' : '⏱️ Longest First'}
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between flex-wrap gap-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredAndSortedSessions.length} of {sessions.length} sessions
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium text-sm"
              title="Clear all filters"
            >
              🔄 Clear Filters
            </button>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-sm flex items-center gap-2"
              title="Export filtered sessions to CSV"
            >
              📥 Export CSV
            </button>
          </div>
        </div>
      </div>

      <Table columns={columns} data={filteredAndSortedSessions} />
    </div>
  );
};

export default UserSessions;

